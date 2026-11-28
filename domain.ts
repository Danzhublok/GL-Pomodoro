import type { Tables } from '@/integrations/supabase/types'
export type Call = Tables<'calls'>
export type Profile = Tables<'profiles'> & { role: 'consultor'|'gerente'|'gestor' }
export type Team = Tables<'teams'>
export const periods = [
  {id:1,start:'09:00',end:'10:30'}, {id:2,start:'10:30',end:'12:00'},
  {id:3,start:'13:30',end:'14:55'}, {id:4,start:'15:00',end:'16:00'},
  {id:5,start:'16:30',end:'18:00'}, {id:6,start:'18:00',end:'19:00'},
] as const
export const statuses = {
  no_appointment: {label:'Sem agendamento',short:'Sem agendamento',tone:'red'},
  pending: {label:'Aguardando confirmação',short:'A confirmar',tone:'orange'},
  scheduled: {label:'Agendamento confirmado',short:'Agendado',tone:'green'},
  arrived: {label:'Chegou em loja',short:'Em loja',tone:'blue'},
} as const
export type Status = keyof typeof statuses
export function activePeriod(minutes:number) { return periods.find(p=>minutes>=toMinutes(p.start)&&minutes<toMinutes(p.end)) }
export function toMinutes(time:string) { const [h,m]=time.split(':').map(Number); return (h??0)*60+(m??0) }
export function loginEmail(login:string) { const normalized=login.trim().toLowerCase(); if(!/^[a-z0-9][a-z0-9._-]{2,29}$/.test(normalized)) throw new Error('Use de 3 a 30 letras, números, pontos, traços ou sublinhados no login.'); return `${normalized}@lobos.local` }
export function summary(calls:Call[]) { return {total:calls.length,pending:calls.filter(c=>c.status==='pending').length,scheduled:calls.filter(c=>c.status==='scheduled'||c.status==='arrived').length,arrived:calls.filter(c=>c.status==='arrived').length,won:calls.filter(c=>c.outcome==='won').length} }
export const pageHead=(title:string)=>({meta:[{title:`${title} · GL · Gestão Comercial`},{name:'description',content:'Gestão de ligações, pomodoros e resultados da equipe GL.'},{property:'og:title',content:`${title} · GL · Gestão Comercial`},{property:'og:description',content:'Acompanhe ligações, agendamentos e desempenho comercial.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]})
