export function Card({ title, children, className = '' }) {
  return (
    <section
      className={`border-2 border-card-border bg-card p-5 shadow-[0_4px_0_rgba(0,0,0,0.35)] ${className}`}
    >
      <h2 className="mb-4 font-pixel text-[0.7rem] uppercase tracking-wider text-muted">
        {title}
      </h2>
      {children}
    </section>
  )
}

export function Skeleton({ className = '' }) {
  return <div className={`animate-pulse bg-input ${className}`} aria-hidden="true" />
}
