import { useState } from 'react'
import { Badge, Button, Card, Progress, Modal, Input } from '@/components/ui'
import { PageHeader } from '@/components/layout/PageHeader'
import { useAuthStore } from '@/store/auth.store'
import { formatDate } from '@/utils/formatters'
import { cn } from '@/utils/cn'

const TABS = ['Skills', 'Experience', 'Allocations', 'Performance'] as const

const MOCK_EXPERIENCE = [
  {
    role: 'Junior Frontend Developer',
    company: 'AZAL (Azerbaijan Airlines)',
    period: '2023 – Present',
    description: 'Building internal portals and redesigning the passenger-facing booking UI using React and TypeScript.',
    isHolding: true,
  },
  {
    role: 'Intern Software Developer',
    company: 'Kapital Bank',
    period: '2022 – 2023',
    description: 'Contributed to the mobile banking front-end team using Vue.js and REST API integrations.',
    isHolding: false,
  },
]

const MOCK_KPI = [
  { label: 'Code Review Quality', value: 82 },
  { label: 'Sprint Velocity', value: 74 },
  { label: 'Bug Resolution Rate', value: 90 },
  { label: 'Peer Collaboration', value: 88 },
]

const MOCK_FEEDBACK = [
  {
    manager: 'Rauf Məmmədov',
    role: 'Engineering Manager',
    content: 'Shows strong ownership of tasks and proactive communication. Good candidate for a mid-level promotion in the next cycle.',
    date: 'Oct 2024',
  },
]

export default function ProfilePage() {
  const user = useAuthStore((s) => s.user)
  const updateProfile = useAuthStore((s) => s.updateProfile)
  const [tab, setTab] = useState<(typeof TABS)[number]>('Skills')
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [formData, setFormData] = useState({ firstName: user?.firstName || '', lastName: user?.lastName || '' })

  if (!user) return null

  const handleSave = async () => {
    await updateProfile(formData)
    setIsEditOpen(false)
  }

  return (
    <div>
      <div className="mb-6 overflow-hidden rounded-lg border border-border bg-gradient-to-r from-primary-dark to-primary text-fg-inverse">
        <div className="p-6 md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-primary-light text-2xl font-semibold text-primary-dark">
                {user.firstName[0]}
                {user.lastName[0]}
              </span>
              <div>
                <h1 className="font-display text-xl font-semibold">
                  {user.firstName} {user.lastName}
                </h1>
                <p className="mt-1 text-sm text-fg-inverse/80">
                  {user.position} · {user.company.name}
                </p>
                <Badge variant="success" className="mt-2 border-accent-dark/30">
                  {user.status}
                </Badge>
              </div>
            </div>
            <Button
              variant="secondary"
              className="border-fg-inverse/30 bg-white/10 text-fg-inverse hover:bg-white/20"
              onClick={() => setIsEditOpen(true)}
            >
              Edit profile
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap gap-6 text-sm">
            <span>{(user.skills || []).length} skills</span>
            <span>Performance {user.performanceScore || 0}</span>
            <span>Joined {user.joinedAt ? formatDate(user.joinedAt) : 'N/A'}</span>
          </div>
        </div>
      </div>

      <Modal open={isEditOpen} onClose={() => setIsEditOpen(false)} title="Edit Profile">
        <div className="space-y-4">
          <Input label="First Name" value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} />
          <Input label="Last Name" value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} />
          <Button onClick={() => void handleSave()}>Save Changes</Button>
        </div>
      </Modal>

      <PageHeader title="Profile details" />

      <div className="mb-4 flex flex-wrap gap-2 border-b border-border pb-2">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={cn(
              'rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
              tab === t
                ? 'bg-primary text-fg-inverse'
                : 'text-fg-secondary hover:bg-surface-2',
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'Skills' ? (
        <Card>
          <div className="flex flex-wrap gap-2">
            {(user.skills || []).map((s) => (
              <Badge key={s.id} variant="primary">
                {s.name} · {s.level}
              </Badge>
            ))}
          </div>
        </Card>
      ) : null}

      {tab === 'Experience' ? (
        <div className="space-y-0 relative pl-2">
          <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-border" />
          {MOCK_EXPERIENCE.map((exp, i) => (
            <div key={i} className="relative pl-10 pb-6 last:pb-0">
              <div className={cn(
                'absolute left-0 top-1.5 h-5 w-5 rounded-full border-2 border-white shadow-sm z-10',
                exp.isHolding ? 'bg-primary' : 'bg-fg-muted',
              )} />
              <Card className={cn(
                'border transition-all',
                exp.isHolding
                  ? 'bg-primary/5 border-primary/20 ring-1 ring-primary/5'
                  : 'bg-surface border-border',
              )}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <h4 className="font-bold text-fg flex items-center gap-2">
                    {exp.role}
                    {exp.isHolding && (
                      <Badge className="bg-primary text-white text-[10px] h-5 px-1.5 uppercase font-bold tracking-tighter">
                        Holding
                      </Badge>
                    )}
                  </h4>
                  <span className="text-xs font-bold text-fg-muted bg-surface-2 px-2 py-0.5 rounded-full border border-border">
                    {exp.period}
                  </span>
                </div>
                <p className="text-sm font-semibold text-primary mb-2">{exp.company}</p>
                <p className="text-sm text-fg-secondary leading-relaxed">{exp.description}</p>
              </Card>
            </div>
          ))}
        </div>
      ) : null}

      {tab === 'Allocations' ? (
        <Card className="space-y-4">
          {(user.allocation || []).map((a) => (
            <div key={`${a.companyId}-${a.projectName}`}>
              <div className="flex justify-between text-sm">
                <span className="font-medium text-fg">{a.projectName}</span>
                <span className="font-mono text-fg-secondary">{a.percent}%</span>
              </div>
              <Progress value={a.percent} className="mt-2" />
              <p className="mt-1 text-xs text-fg-muted">
                {a.companyName} · since {formatDate(a.startDate)}
              </p>
            </div>
          ))}
        </Card>
      ) : null}

      {tab === 'Performance' ? (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {MOCK_KPI.map((k) => (
              <Card key={k.label}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-fg">{k.label}</span>
                  <span className={cn(
                    'text-sm font-mono font-bold',
                    k.value >= 80 ? 'text-success' : k.value >= 60 ? 'text-warning' : 'text-danger',
                  )}>
                    {k.value}%
                  </span>
                </div>
                <Progress
                  value={k.value}
                  barClassName={k.value >= 80 ? 'bg-success' : k.value >= 60 ? 'bg-warning' : 'bg-danger'}
                />
              </Card>
            ))}
          </div>
          <Card>
            <h4 className="font-semibold text-fg mb-3">Manager Feedback</h4>
            {MOCK_FEEDBACK.map((fb, i) => (
              <div key={i} className="rounded-lg bg-surface-2 border border-border p-4">
                <p className="text-sm text-fg italic mb-3">"{fb.content}"</p>
                <div className="flex justify-between items-center border-t border-border/50 pt-2">
                  <div>
                    <p className="text-sm font-bold text-fg">{fb.manager}</p>
                    <p className="text-xs text-fg-muted">{fb.role}</p>
                  </div>
                  <span className="text-xs font-bold text-fg-muted">{fb.date}</span>
                </div>
              </div>
            ))}
          </Card>
        </div>
      ) : null}
    </div>
  )
}
