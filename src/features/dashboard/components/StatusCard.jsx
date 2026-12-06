import { Card, Skeleton } from './Card.jsx'

export function StatusCard({ isLoading, isError, error }) {
  let content
  if (isLoading) {
    content = <Skeleton className="h-7 w-32" />
  } else if (isError) {
    content = (
      <>
        <StatusBadge online={false} />
        <p className="mt-3 text-sm text-error">{error?.message}</p>
      </>
    )
  } else {
    content = <StatusBadge online />
  }

  return (
    <Card title="RCON Status">
      {content}
      <p className="mt-3 text-xs text-muted">
        Reflects whether the backend can reach the server over RCON.
      </p>
    </Card>
  )
}

function StatusBadge({ online }) {
  return (
    <span className="inline-flex items-center gap-2 text-lg font-semibold">
      <span
        className={`size-3 ${online ? 'bg-accent' : 'bg-error'}`}
        aria-hidden="true"
      />
      <span className={online ? 'text-success' : 'text-error'}>
        {online ? 'Online' : 'Unreachable'}
      </span>
    </span>
  )
}
