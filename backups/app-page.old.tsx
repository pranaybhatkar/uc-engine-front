import type { ReactNode } from "react";
import links from "@/data/links.json";
import stats from "@/data/stats.json";

function isReady(value: string) {
  return value !== "" && !value.startsWith("PASTE_");
}

function ActionLink({
  href,
  label,
  description,
  note,
  primary = false,
}: {
  href: string;
  label: string;
  description: string;
  note?: string;
  primary?: boolean;
}) {
  if (!isReady(href)) {
    return (
      <button
        type="button"
        disabled
        className="flex h-full w-full flex-col items-start rounded-md border border-line p-5 text-left"
      >
        <span className="font-serif text-lg text-muted">Link coming soon</span>
        <span className="mt-3 text-sm leading-relaxed text-muted">{description}</span>
        {note ? <span className="mt-3 text-xs leading-relaxed text-muted">{note}</span> : null}
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex h-full w-full flex-col items-start rounded-md border p-5 text-left ${
        primary ? "border-accent bg-accent text-paper" : "border-ink text-ink"
      }`}
    >
      <span className="font-serif text-lg">{label}</span>
      <span className="mt-3 text-sm leading-relaxed">{description}</span>
      {note ? <span className="mt-3 text-xs leading-relaxed">{note}</span> : null}
    </a>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-14 border-t border-line pt-8 sm:mt-16">
      <h2 className="font-serif text-2xl leading-tight sm:text-3xl">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="load-in mx-auto w-full max-w-[720px] px-5 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
      <header>
        <h1 className="font-serif text-3xl leading-tight sm:text-5xl">
          UC Repeat-Booking Discovery Engine
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          Reads public posts about Urban Company and shows where customers drop off before booking a second service.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <ActionLink
          href={links.tryIt}
          label="Test a post"
          description="Paste a public post and watch the engine tag it. You can agree or disagree."
          note="Do not paste names, phone numbers, addresses or booking details."
          primary
        />
        <ActionLink
          href={links.explore}
          label="Ask the engine a question"
          description="Pick one of eight growth questions and see counts, real quotes and what Urban Company says publicly."
        />
      </div>

      <Section title="How it works">
        <ol className="space-y-5">
          <li className="flex gap-4">
            <span className="font-serif text-accent">1</span>
            <p className="leading-relaxed">We collect public posts from app stores and forums.</p>
          </li>
          <li className="flex gap-4">
            <span className="font-serif text-accent">2</span>
            <p className="leading-relaxed">
              An AI reads each post and tags the point in the customer journey where they dropped off, with a quote from the post as proof.
            </p>
          </li>
          <li className="flex gap-4">
            <span className="font-serif text-accent">3</span>
            <p className="leading-relaxed">You explore the counts, quotes and patterns.</p>
          </li>
        </ol>
      </Section>

      <Section title="Where customers drop off">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-6">
          {stats.stages.map((stage) => (
            <div key={stage.code} className="rounded-lg border border-line bg-white/40 p-3">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-serif text-sm text-accent">{stage.code}</span>
                <span className="text-xs tabular-nums text-muted">{stage.count}</span>
              </div>
              <p className="mt-1 text-sm leading-snug">{stage.name}</p>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-line" aria-hidden="true">
                <div className="h-full rounded-full bg-accent" style={{ width: `${stage.barPercent}%` }} />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-muted">{stats.whereTheyDrop.note}</p>
        <ul className="mt-3 space-y-3">
          {stats.whereTheyDrop.rows.map((row) => (
            <li
              key={row.label}
              className="flex flex-col gap-1 border-b border-line pb-3 sm:flex-row sm:justify-between sm:gap-6"
            >
              <span className="leading-relaxed">{row.label}</span>
              <span className="shrink-0 text-sm tabular-nums text-muted">
                {row.count} · {row.share}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="How far to trust it">
        <dl className="space-y-3">
          {stats.quality.map((item) => (
            <div key={item.label} className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
              <dt className="text-muted">{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-6 leading-relaxed">
          Posts come from public reviews and forums, so unhappy customers are over-represented. Counts show what people write, not how many customers behave this way. Posts from customers who quietly stopped using the service are missing, which is why I also interviewed real customers.
        </p>
        <p className="mt-4 leading-relaxed">
          Posts read: {stats.postsReadSoFar} of {stats.postsCollected}, as of {stats.asOf}.
        </p>
        <p className="mt-4 leading-relaxed">
          The two forms run the engine as it was frozen after the first run, which does not know the 8 leaves I added by hand afterwards. Posts about those causes show NEW in the forms. My final leaf for each post is in the workbook, next to the engine&apos;s own tag.
        </p>
      </Section>

      <Section title="What it does not do">
        <ul className="space-y-2 leading-relaxed">
          <li>Never books or cancels anything.</li>
          <li>Never messages Urban Company or its professionals.</li>
          <li>Never scrapes or logs in to any account.</li>
          <li>Never asks for personal data.</li>
        </ul>
      </Section>

      {(isReady(links.evidenceLog) || links.deck !== "") && (
        <nav aria-label="Project documents" className="mt-14 flex flex-wrap gap-x-6 gap-y-2 text-sm underline underline-offset-4 sm:mt-16">
          {isReady(links.evidenceLog) ? (
            <a href={links.evidenceLog} target="_blank" rel="noopener noreferrer">
              AI evidence log
            </a>
          ) : null}
          {links.deck !== "" ? (
            <a href={links.deck} target="_blank" rel="noopener noreferrer">
              Project deck
            </a>
          ) : null}
        </nav>
      )}

      <footer className="mt-16 border-t border-line pt-6 text-xs leading-relaxed text-muted">
        Independent graduation project for the NextLeap PM Fellowship. Not affiliated with, endorsed by or built by Urban Company.
      </footer>
    </main>
  );
}
