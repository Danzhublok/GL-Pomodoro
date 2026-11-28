import { useEffect, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useServerFn } from '@tanstack/react-start'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { GlassButton } from '@/components/ui/glass-button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import type { Profile, Team } from './domain'
import { manageTeam } from './data.functions'

export function TeamForm({ open, onOpenChange, editing, managers }: {
  open: boolean
  onOpenChange: (open: boolean) => void
  editing: Team | null
  managers: Profile[]
}) {
  const [name, setName] = useState('')
  const [managerId, setManagerId] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const save = useServerFn(manageTeam)
  const queryClient = useQueryClient()

  useEffect(() => {
    if (open) {
      setName(editing?.name ?? '')
      setManagerId(editing?.manager_id ?? '')
      setError('')
    }
  }, [open, editing])

  useEffect(() => {
    if (open && !editing && !managerId && managers[0]?.id) {
      setManagerId(managers[0].id)
    }
  }, [open, editing, managerId, managers])

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      await save({ data: { id: editing?.id ?? null, name, managerId } })
      await queryClient.invalidateQueries({ queryKey: ['workspace'] })
      onOpenChange(false)
      toast.success('Equipe salva.')
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Não foi possível salvar a equipe.')
    } finally {
      setBusy(false)
    }
  }

  return <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent>
      <DialogTitle>{editing ? 'Editar equipe' : 'Criar equipe'}</DialogTitle>
      <DialogDescription>Defina o nome da equipe e seu gerente responsável.</DialogDescription>
      <form className="form-grid" onSubmit={submit}>
        <label className="form-full">Nome da equipe
          <input value={name} onChange={event => setName(event.target.value)} minLength={2} maxLength={80} required placeholder="Ex.: Equipe Horizonte" />
        </label>
        <label className="form-full">Gerente responsável
          <select value={managerId} onChange={event => setManagerId(event.target.value)} required disabled={!managers.length}>
            <option value="">{managers.length ? 'Selecione um gerente' : 'Crie um acesso de gerente primeiro'}</option>
            {managers.map(manager => <option key={manager.id} value={manager.id}>{manager.name}</option>)}
          </select>
        </label>
        {error && <p className="error-text form-full" role="alert">{error}</p>}
        <div className="form-actions form-full">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <GlassButton type="submit" size="sm" disabled={busy || !managers.length}>{busy ? 'Salvando…' : 'Salvar equipe'}</GlassButton>
        </div>
      </form>
    </DialogContent>
  </Dialog>
}
