import type { ReactNode } from 'react'

export function ContentPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <article className="glass-card rounded-[2rem] p-6 md:p-10">
        <h1 className="text-balance font-heading text-3xl font-semibold">{title}</h1>
        <div className="mt-6 flex flex-col gap-4 leading-relaxed text-muted-foreground [&_h2]:mt-4 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_a]:font-semibold [&_a]:text-primary [&_a]:underline">
          {children}
        </div>
      </article>
    </main>
  )
}
