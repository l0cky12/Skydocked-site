"use client";
import { useState } from "react";
import Image from "next/image";

const screens = [
  { id: "juno", name: "Juno", caption: "Juno finds a night train and sets a reminder to book it." },
  { id: "tally", name: "Tally", caption: "Tally compares bills and spots a price increase." },
  { id: "quill", name: "Quill", caption: "Quill checks the design notes every Friday." },
  { id: "sprocket", name: "Sprocket", caption: "Sprocket asks before running a test on your code." },
];
export function ScreenTour() {
  const [screen, select] = useState(screens[0]);
  return (
    <section className="stage" aria-label="Skydocked screenshots with sample data">
      <picture className="screen">
        <source
          media="(max-width:605px)"
          srcSet={`/media/${screen.id}-narrow@2x.webp`}
          width={728}
          height={1248}
        />
        <Image
          unoptimized
          loading="eager"
          width={2064}
          height={1192}
          alt={screen.caption}
          src={`/media/${screen.id}-wide@2x.webp`}
        />
      </picture>
      <div className="tabs">
        {screens.map((s) => (
          <button key={s.id} className="tab" onClick={() => select(s)} aria-pressed={s.id === screen.id}>
            <Image src={`/art/${s.id}.svg`} alt="" width={36} height={24} />
            {s.name}
          </button>
        ))}
      </div>
      <p className="caption" aria-live="polite">
        {screen.caption}
      </p>
    </section>
  );
}
