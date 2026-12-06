import { useServerPlayers, REFRESH_INTERVAL_MS } from './hooks/useServerPlayers.js'
import { StatusCard } from './components/StatusCard.jsx'
import { PlayerCountCard } from './components/PlayerCountCard.jsx'
import { PlayerListCard } from './components/PlayerListCard.jsx'

export default function DashboardPage() {
  const { data, error, isPending, isError, isFetching, dataUpdatedAt, errorUpdatedAt, refetch } =
    useServerPlayers()

  const lastUpdated = Math.max(dataUpdatedAt, errorUpdatedAt)

  return (
    <div>
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-pixel text-base sm:text-lg">Dashboard</h1>
          <p className="mt-2 text-sm text-muted">
            {lastUpdated
              ? `Last updated ${new Date(lastUpdated).toLocaleTimeString()}`
              : 'Loading…'}
            {' · '}auto-refresh every {REFRESH_INTERVAL_MS / 1000}s
          </p>
        </div>
        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="border-2 border-black bg-accent px-4 py-2 font-pixel text-[0.65rem] text-white shadow-[inset_-3px_-3px_0_var(--color-accent-dark),inset_3px_3px_0_rgba(255,255,255,0.25)] hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
        >
          {isFetching ? 'Refreshing…' : 'Refresh'}
        </button>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <StatusCard isLoading={isPending} isError={isError} error={error} />
        <PlayerCountCard data={data} isLoading={isPending} isError={isError} />
        <PlayerListCard data={data} isLoading={isPending} isError={isError} />
      </div>
    </div>
  )
}
