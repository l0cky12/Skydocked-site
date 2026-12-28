"use client";
import Image from "next/image";
import { useState } from "react";
import { examples, type Example } from "@/lib/examples";

type Step = "start" | "choose" | Example["choices"][number];

export function Conversation({ example }: { example: Example }) {
  const [step, setStep] = useState<Step>("start");
  const { id, name, greeting, prompt, answer, choices } = example;
  return (
    <div className="demo">
      <div className="demohead">
        <Image src={`/art/${id}.svg`} width={58} height={38} alt="" />
        <strong>{name}</strong>
        <button onClick={() => setStep("start")}>↻ Restart</button>
      </div>
      <div aria-live="polite">
        <div className="bubble">{greeting}</div>
        {step !== "start" && (
          <>
            <div className="bubble me">{prompt}</div>
            <div className="bubble">{answer}</div>
          </>
        )}
        {typeof step === "object" && (
          <>
            <div className="bubble me">{step.question}</div>
            <div className="bubble">{step.reply}</div>
          </>
        )}
      </div>
      <div className="replies">
        {step === "start" ? (
          <button onClick={() => setStep("choose")}>{prompt}</button>
        ) : step === "choose" ? (
          choices.map((c) => (
            <button key={c.question} onClick={() => setStep(c)}>
              {c.question}
            </button>
          ))
        ) : (
          <button onClick={() => setStep("choose")}>Try another reply</button>
        )}
      </div>
      <p className="fine">This demo uses prewritten replies and costs no AI credits.</p>
    </div>
  );
}
export function Demo() {
  const [bot, setBot] = useState(examples[1]);
  return (
    <div className="panes">
      <div className="picker" role="group" aria-label="Choose a sample bot">
        {examples.map((b) => (
          <button key={b.id} onClick={() => setBot(b)} aria-pressed={bot.id === b.id}>
            <Image src={`/art/${b.id}.svg`} width={160} height={105} alt="" loading="eager" />
            {b.name}
          </button>
        ))}
      </div>
      <Conversation key={bot.id} example={bot} />
    </div>
  );
}
