import { cards, featured } from "@/lib/catalog";
import { Gallery, Spotlight } from "@/components/catalog";
import { Sky } from "@/components/sky";
import Link from "next/link";
export const metadata = {
  alternates: { canonical: "/bots" },
  title: "Personal AI bot templates",
  description: "Browse bot templates and add one to Skydocked.",
};
export default function Bots() {
  return (
    <>
      <Sky title="Bot templates" />
      <div className="catalog">
        <Spotlight bots={featured} />
        <Gallery bots={cards} />
        {cards.length > 1 && (
          <p className="note">
            Curious how bots work?{" "}
            <Link href="/demo" className="textlink">
              Try sample conversations →
            </Link>
          </p>
        )}
      </div>
    </>
  );
}
