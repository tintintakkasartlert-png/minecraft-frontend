import { Card, Skeleton } from './Card.jsx'

export function PlayerListCard({ data, isLoading, isError }) {
  let content
  if (isLoading) {
    content = (
      <div className="space-y-2">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-5 w-32" />
      </div>
    )
  } else if (isError) {
    content = <p className="text-sm text-muted">Player list unavailable.</p>
  } else if (!data.parsed) {
    content = (
      <>
        <p className="mb-2 text-sm text-muted">
          Unrecognized server response:
        </p>
        <pre className="whitespace-pre-wrap break-words bg-input p-3 text-sm">
          {data.raw || '(empty)'}
        </pre>
      </>
    )
  } else if (data.players.length === 0) {
    content = <p className="text-sm text-muted">No players online.</p>
  } else {
    content = (
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {data.players.map((name) => (
          <li
            key={name}
            className="flex items-center gap-3 border border-input-border bg-input px-3 py-2"
          >
            <span className="size-2 bg-accent" aria-hidden="true" />
            <span className="truncate">{name}</span>
            {name.startsWith('.') && (
              <span className="ml-auto text-xs text-muted">Bedrock</span>
            )}
          </li>
        ))}
      </ul>
    )
  }

  return (
    <Card title="Online Players" className="md:col-span-2">
      {content}
    </Card>
  )
}
