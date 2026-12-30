import { getReleases } from "@/lib/releases";
import { Sky } from "@/components/sky";
import Link from "next/link";
export const metadata = {
  alternates: { canonical: "/changelog" },
  title: "Desktop app release notes",
  description: "Read about changes and fixes in published versions of Skydocked.",
};
export default async function Changelog() {
  const releases = await getReleases();
  return (
    <>
      <Sky title="Changelog" />
      <div className="wrap">
        <div className="prose">
          {!releases.length && (
            <article>
              <h2>No release notes yet</h2>
              <p>When a version ships, you’ll find its changes here.</p>
            </article>
          )}
          {releases.map((r) => (
            <article key={r.version} className="release">
              <h2>Skydocked {r.version}</h2>
              <time dateTime={r.date}>{r.date}</time>
              {r.sections.map((s) => (
                <section key={s.title}>
                  <h3>{s.title}</h3>
                  <ul>
                    {s.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </article>
          ))}
          <div className="tools">
            <Link className="textlink" href="/download">
              View downloads →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
