import { useQuery } from '@tanstack/react-query'
import { Badge, Card } from '@/components/ui'
import { PageHeader } from '@/components/layout/PageHeader'
import { EmptyState } from '@/components/layout/EmptyState'
import { getSwaps } from '@/services/hr.service'
import { useAuthStore } from '@/store/auth.store'
import { employeeById } from '@/services/mock/employees.mock'
import type { SwapProposal } from '@/types/marketplace.types'

const STATUS_VARIANT: Record<string, 'success' | 'warning' | 'muted'> = {
  pending: 'warning',
  active: 'success',
  completed: 'muted',
}

export default function SwapProposalsPage() {
  const user = useAuthStore((s) => s.user)
  const { data: allSwaps = [], isLoading } = useQuery({
    queryKey: ['swaps'],
    queryFn: getSwaps,
  })

  const swaps = (allSwaps as SwapProposal[]).filter(
    (s) => s.fromEmployeeId === user?.id || s.toEmployeeId === user?.id,
  )

  return (
    <div>
      <PageHeader
        title="Swap proposals"
        description="Swaps suggested by AI, HR or your manager that involve you."
      />
      {isLoading ? (
        <p className="text-sm text-fg-secondary">Loading…</p>
      ) : swaps.length === 0 ? (
        <EmptyState
          title="No swap proposals"
          description="When HR or AI suggests a swap, it will appear here."
        />
      ) : (
        <div className="space-y-4">
          {swaps.map((s) => {
            const partner =
              s.fromEmployeeId === user?.id
                ? employeeById(s.toEmployeeId)
                : employeeById(s.fromEmployeeId)
            const isFrom = s.fromEmployeeId === user?.id
            return (
              <Card key={s.id} className="flex flex-col gap-3 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge variant={STATUS_VARIANT[s.status] ?? 'muted'}>
                      {s.status.charAt(0).toUpperCase() + s.status.slice(1)}
                    </Badge>
                    <Badge variant="primary" className="text-xs">
                      {s.proposedBy === 'ai'
                        ? 'AI suggested'
                        : s.proposedBy === 'hr'
                          ? 'HR created'
                          : 'Manager'}
                    </Badge>
                  </div>
                  <span className="font-mono text-sm font-semibold text-primary">
                    {s.skillMatchScore}% match
                  </span>
                </div>

                <div className="flex items-center gap-3 rounded-md border border-border bg-surface-2 p-3 text-sm">
                  <div className="flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-fg-muted">
                      {isFrom ? 'You' : 'Partner'}
                    </p>
                    <p className="mt-0.5 font-medium text-fg">
                      {user?.firstName} {user?.lastName}
                    </p>
                    <p className="text-xs text-fg-secondary">{user?.company?.name}</p>
                  </div>
                  <span className="text-xl text-fg-muted">&#8596;</span>
                  <div className="flex-1 text-right">
                    <p className="text-xs font-semibold uppercase tracking-wider text-fg-muted">
                      {isFrom ? 'Partner' : 'You'}
                    </p>
                    <p className="mt-0.5 font-medium text-fg">
                      {partner?.firstName ?? '?'} {partner?.lastName ?? ''}
                    </p>
                    <p className="text-xs text-fg-secondary">{partner?.company?.name ?? '—'}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-fg-muted">
                      Duration
                    </span>
                    <p className="mt-0.5 font-medium text-fg">{s.duration}</p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-fg-muted">
                      Salary split
                    </span>
                    <p className="mt-0.5 font-medium text-fg">
                      {s.salarySplit.companyA}% / {s.salarySplit.companyB}%
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-fg-muted">
                      Created
                    </span>
                    <p className="mt-0.5 font-medium text-fg">{s.createdAt}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
