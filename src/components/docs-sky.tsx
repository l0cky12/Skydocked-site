import type { CSSProperties } from "react";
import { DocsBot } from "./docs-bot";

/** Where each bot stands on the horizon. Angles are from the planet’s centre and widths are a percentage of the page. */
const crew = [
  { name: "morning-briefing", angle: -21.2, phoneAngle: -34.5, width: 13, tilt: -8 },
  { name: "ai-phone-caller", angle: -16.28, phoneAngle: -26, width: 14.5, tilt: 6 },
  { name: "avatar-maker", angle: -11.22, phoneAngle: -17.4, width: 15.5, tilt: -5 },
  { name: "ai-setup-importer", angle: -6.15, phoneAngle: -9, width: 15, tilt: -4 },
  { name: "dr-eggbot", angle: 0, phoneAngle: 0, width: 22.5, tilt: 0 },
  { name: "sprocket", angle: 6.36, phoneAngle: 9.4, width: 16, tilt: 5 },
  { name: "researchy", angle: 11.43, phoneAngle: 18, width: 15.5, tilt: -4 },
  { name: "year-in-review", angle: 16.5, phoneAngle: 26.6, width: 15, tilt: 5 },
  { name: "tally", angle: 21.47, phoneAngle: 35, width: 14.5, tilt: -3 },
];

/** The top of the Docs page: the crew on the horizon with the search box below them. */
export function CrewSky({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="docs-sky crew">
      <h1>{title}</h1>
      <div className="crew-planet" aria-hidden="true" />
      <div className="crew-line" aria-hidden="true">
        {crew.map(({ name, angle, phoneAngle, width, tilt }, i) => (
          <i
            key={name}
            style={
              {
                "--angle": `${angle}deg`,
                "--phone-angle": `${phoneAngle}deg`,
                "--width": width,
                "--tilt": `${tilt}deg`,
                "--i": i,
              } as CSSProperties
            }
          >
            <DocsBot name={name} />
          </i>
        ))}
      </div>
      {children}
    </div>
  );
}
