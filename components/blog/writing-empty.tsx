import { categories } from "@/data/writing";

/** Honest empty state shown until the first article is published. */
export function WritingEmpty() {
  return (
    <div className="grid gap-10 border-t border-line pt-8 md:grid-cols-9">
      <div className="md:col-span-4">
        <p className="font-serif text-3xl leading-tight text-fg">The first essays are in progress.</p>
        <p className="mt-3 text-fg-muted">
          Notes on engineering, architecture and building products will appear here. Subscribe via{" "}
          <a href="/writing/rss.xml" className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent">
            RSS
          </a>{" "}
          to get them first.
        </p>
      </div>
      <div className="md:col-span-5">
        <p className="meta mb-4">On the desk</p>
        <ul className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <li key={c.id} className="rounded-full border border-line px-3 py-1 text-sm text-fg-muted">
              {c.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
