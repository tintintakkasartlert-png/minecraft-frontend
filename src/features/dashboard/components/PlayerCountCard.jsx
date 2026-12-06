import { Card, Skeleton } from './Card.jsx'

export function PlayerCountCard({ data, isLoading, isError }) {
  let content
  if (isLoading) {
    content = <Skeleton className="h-9 w-24" />
  } else if (isError || !data?.parsed) {
    content = <p className="text-3xl font-semibold text-muted">—</p>
  } else {
    const percent = data.max > 0 ? Math.min(100, (data.online / data.max) * 100) : 0
    content = (
      <>
        <p className="text-3xl font-semibold">
          {data.online}
          <span className="text-lg text-muted"> / {data.max}</span>
        </p>
        <div
          className="mt-3 h-2 bg-input"
          role="progressbar"
          aria-valuenow={data.online}
          aria-valuemin={0}
          aria-valuemax={data.max}
          aria-label="Server capacity"
        >
          <div className="h-full bg-accent" style={{ width: `${percent}%` }} />
        </div>
      </>
    )
  }

  return <Card title="Players Online">{content}</Card>
}
