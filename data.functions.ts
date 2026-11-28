import { createServerFn } from '@tanstack/react-start'
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware'
import { z } from 'zod'
import { loginEmail } from './domain'

export const getWorkspace = createServerFn({ method: 'GET' })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const [profiles, roles, teams] = await Promise.all([
      context.supabase.from('profiles').select('*'),
      context.supabase.from('user_roles').select('*'),
      context.supabase.from('teams').select('*').order('name'),
    ])
    if (profiles.error || roles.error || teams.error) throw new Error('Não foi possível carregar os dados da equipe.')
    const calls = []
    for (let start = 0; ; start += 1000) {
      const result = await context.supabase.from('calls').select('*').order('created_at', { ascending: false }).range(start, start + 999)
      if (result.error) throw result.error
      calls.push(...result.data)
      if (result.data.length < 1000) break
    }
    return {
      userId: context.userId,
      profiles: profiles.data.map(profile => ({ ...profile, role: roles.data.find(role => role.user_id === profile.id)?.role ?? 'consultor' })),
      teams: teams.data,
      calls,
    }
  })

const callSchema = z.object({
  id: z.string().uuid().optional(), client_name: z.string().max(120), phone: z.string().max(30),
  status: z.enum(['no_appointment', 'pending', 'scheduled', 'arrived']), outcome: z.enum(['won', 'lost']).nullable(),
  pomodoro: z.number().int().min(1).max(6), appointment_at: z.string().nullable(), notes: z.string().max(2000),
}).refine(call => call.status === 'no_appointment' || (call.client_name.trim().length > 0 && call.phone.replace(/\D/g, '').length >= 8), 'Informe o nome e telefone do cliente.')
  .refine(call => call.outcome === null || call.status === 'arrived', 'Registre a chegada antes do fechamento.')

export const saveCall = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(callSchema).handler(async ({ context, data }) => {
  const { id, ...values } = data
  const result = id
    ? await context.supabase.from('calls').update(values).eq('id', id).eq('consultant_id', context.userId).select().single()
    : await context.supabase.from('calls').insert({ ...values, consultant_id: context.userId }).select().single()
  if (result.error) throw new Error('Não foi possível salvar a ligação.')
  return result.data
})

const memberSchema = z.object({
  name: z.string().trim().min(2).max(80), username: z.string().regex(/^[A-Za-z0-9][A-Za-z0-9._-]{2,29}$/),
  password: z.string().min(8), role: z.enum(['consultor', 'gerente', 'gestor']), managerId: z.string().uuid().nullable(),
})

export const createMember = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(memberSchema).handler(async ({ context, data }) => {
  const check = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'gestor' })
  if (check.error || !check.data) throw new Error('Somente o gestor pode criar acessos.')
  if (data.role !== 'consultor' && data.managerId) throw new Error('Somente consultores podem ser vinculados a um gerente.')
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server')
  const result = await supabaseAdmin.auth.admin.createUser({ email: loginEmail(data.username), password: data.password, email_confirm: true, user_metadata: { name: data.name, username: data.username.trim().toLowerCase() } })
  if (result.error || !result.data.user) throw new Error('Não foi possível criar o acesso. Verifique se o login já existe.')
  const roleResult = await context.supabase.rpc('manage_member', { target: result.data.user.id, new_role: data.role, ...(data.managerId ? { new_manager: data.managerId } : {}) })
  if (roleResult.error) { await supabaseAdmin.auth.admin.deleteUser(result.data.user.id); throw new Error(roleResult.error.message) }
  return { ok: true }
})

export const editMember = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(z.object({
  id: z.string().uuid(), name: z.string().trim().min(2).max(80), role: z.enum(['consultor', 'gerente', 'gestor']), managerId: z.string().uuid().nullable(),
})).handler(async ({ context, data }) => {
  const check = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'gestor' })
  if (check.error || !check.data) throw new Error('Somente o gestor pode alterar acessos.')
  const roleResult = await context.supabase.rpc('manage_member', { target: data.id, new_role: data.role, ...(data.managerId ? { new_manager: data.managerId } : {}) })
  if (roleResult.error) throw new Error(roleResult.error.message)
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server')
  const profileResult = await supabaseAdmin.from('profiles').update({ name: data.name }).eq('id', data.id)
  if (profileResult.error) throw new Error('A função foi salva, mas não foi possível atualizar o nome.')
  const authResult = await supabaseAdmin.auth.admin.updateUserById(data.id, { user_metadata: { name: data.name } })
  if (authResult.error) throw new Error('O nome foi salvo, mas não foi possível atualizar os dados de autenticação.')
  return { ok: true }
})

export const manageTeam = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(z.object({
  id: z.string().uuid().nullable(), name: z.string().trim().min(2).max(80), managerId: z.string().uuid(),
})).handler(async ({ context, data }) => {
  const result = await context.supabase.rpc('manage_team', { _name: data.name, _manager_id: data.managerId, ...(data.id ? { _team_id: data.id } : {}) })
  if (result.error) throw new Error(result.error.message)
  return { ok: true }
})

