import type { ReactNode } from 'react'
import type { Asset, ProjectHealth, ProjectStage } from '../domain/types'

export function PageHeader({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return <header className="page-header"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lede">{description}</p></div>{action}</header>
}
export function StatusPill({ children, tone = 'ink' }: { children: ReactNode; tone?: string }) { return <span className={`pill pill--${tone}`}>{children}</span> }
export function StagePill({ stage }: { stage: ProjectStage }) { return <StatusPill tone={stage === 'storyboard' ? 'coral' : stage === 'script' ? 'blue' : stage === 'development' ? 'gold' : 'green'}>{stage}</StatusPill> }
export function HealthDot({ health }: { health: ProjectHealth }) { return <span className={`health health--${health}`}>{health}</span> }
export function AssetArt({ asset }: { asset: Asset }) { return <div className={`asset-art asset-art--${asset.type}`} style={{ '--asset-accent': asset.accent } as React.CSSProperties}><span>{asset.type.slice(0, 2).toUpperCase()}</span><i /><b /></div> }
export function EmptyState({ title, copy }: { title: string; copy: string }) { return <div className="empty-state"><span>○</span><h3>{title}</h3><p>{copy}</p></div> }
