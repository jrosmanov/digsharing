import { useState } from 'react'
import { Badge, Button, Card, Progress } from '@/components/ui'
import { PageHeader } from '@/components/layout/PageHeader'
import { toast } from 'react-toastify'
import { cn } from '@/utils/cn'

const TRAINING_PLANS = [
  {
    id: 'tp_001',
    employee: 'Ali Əliyev',
    company: 'AZAL',
    program: 'Advanced TypeScript & React Patterns',
    provider: 'Udemy Business',
    durationWeeks: 6,
    progressPercent: 45,
    status: 'in_progress',
    startDate: '2024-10-01',
    skills: ['TypeScript', 'React', 'Testing'],
    priority: 'high',
  },
  {
    id: 'tp_002',
    employee: 'Nigar Həsənova',
    company: 'ADY (Azerbaijan Railways)',
    program: 'Project Management Professional (PMP)',
    provider: 'PMI',
    durationWeeks: 12,
    progressPercent: 80,
    status: 'in_progress',
    startDate: '2024-08-15',
    skills: ['Project Management', 'Agile', 'Risk Management'],
    priority: 'medium',
  },
  {
    id: 'tp_003',
    employee: 'Kamran Babayev',
    company: 'Azərkosmos',
    program: 'Cloud Architecture on AWS',
    provider: 'AWS Training',
    durationWeeks: 8,
    progressPercent: 100,
    status: 'completed',
    startDate: '2024-07-01',
    skills: ['AWS', 'Cloud Architecture', 'DevOps'],
    priority: 'low',
  },
  {
    id: 'tp_004',
    employee: 'Laman Zeynalova',
    company: 'AzEnergy',
    program: 'Python for Financial Analysis',
    provider: 'Coursera',
    durationWeeks: 4,
    progressPercent: 0,
    status: 'scheduled',
    startDate: '2024-12-01',
    skills: ['Python', 'Data Analysis', 'Finance'],
    priority: 'high',
  },
  {
    id: 'tp_005',
    employee: 'Shahin Rzayev',
    company: 'ADY (Azerbaijan Railways)',
    program: 'AutoCAD Advanced Civil 3D',
    provider: 'Autodesk Learning',
    durationWeeks: 5,
    progressPercent: 20,
    status: 'in_progress',
    startDate: '2024-11-01',
    skills: ['AutoCAD', 'Civil 3D', 'BIM'],
    priority: 'medium',
  },
]

const STATUS_LABELS: Record<string, { label: string; variant: 'success' | 'warning' | 'primary' | 'muted' }> = {
  completed:    { label: 'Completed',   variant: 'success'  },
  in_progress:  { label: 'In Progress', variant: 'primary'  },
  scheduled:    { label: 'Scheduled',   variant: 'warning'  },
}

const PRIORITY_CLASS: Record<string, string> = {
  high:   'border-l-danger',
  medium: 'border-l-warning',
  low:    'border-l-success',
}

export default function TrainingPage() {
  const [filter, setFilter] = useState<'all' | 'in_progress' | 'scheduled' | 'completed'>('all')

  const plans = filter === 'all'
    ? TRAINING_PLANS
    : TRAINING_PLANS.filter((p) => p.status === filter)

  const handleRemind = (name: string) => {
    toast.info(`Reminder sent to ${name}.`)
  }

  return (
    <div>
      <PageHeader
        title="Training plans"
        description="Track L&D programs across the holding and manage employee upskilling."
        actions={
          <Button type="button" onClick={() => toast.info('New plan form coming soon.')}>
            + New Plan
          </Button>
        }
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {(['all', 'in_progress', 'scheduled', 'completed'] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={cn(
              'rounded-md px-3 py-1.5 text-sm font-medium transition-colors capitalize',
              filter === f
                ? 'bg-primary text-fg-inverse'
                : 'bg-surface-2 text-fg-secondary hover:bg-surface-2/70',
            )}
          >
            {f === 'all' ? 'All' : f.replace('_', ' ')}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {plans.map((p) => {
          const st = STATUS_LABELS[p.status] ?? { label: p.status, variant: 'muted' as const }
          return (
            <Card
              key={p.id}
              className={cn('border-l-4', PRIORITY_CLASS[p.priority])}
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="font-semibold text-fg">{p.program}</h3>
                    <Badge variant={st.variant}>{st.label}</Badge>
                  </div>
                  <p className="text-sm text-fg-secondary">
                    <span className="font-medium text-fg">{p.employee}</span> · {p.company}
                  </p>
                  <p className="text-xs text-fg-muted mt-0.5">
                    Provider: {p.provider} · {p.durationWeeks} weeks · Started {p.startDate}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {p.skills.map((s) => (
                      <Badge key={s} variant="muted" className="text-xs">{s}</Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2 md:items-end md:min-w-[160px]">
                  {p.status !== 'scheduled' && (
                    <div className="w-full md:w-40">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-fg-muted">Progress</span>
                        <span className="font-mono font-bold text-fg">{p.progressPercent}%</span>
                      </div>
                      <Progress
                        value={p.progressPercent}
                        barClassName={
                          p.progressPercent === 100
                            ? 'bg-success'
                            : p.progressPercent > 50
                              ? 'bg-primary'
                              : 'bg-warning'
                        }
                      />
                    </div>
                  )}
                  {p.status !== 'completed' && (
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      onClick={() => handleRemind(p.employee)}
                    >
                      Send Reminder
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
