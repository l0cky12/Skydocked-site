"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./features.module.css";

const answers = [
  {
    name: "Quill",
    question: "When is the proof due?",
    reply: "Friday at noon. The printer needs the artwork by Thursday.",
  },
  {
    name: "Tally",
    question: "What will 50 copies cost?",
    reply: "$85 for 50 posters, plus $10 for the proof. That leaves $25 in the budget.",
  },
];

function Message({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div className={styles.message}>
      <Image src={`/art/${name.toLowerCase()}.svg`} alt="" width={76} height={50} loading="eager" />
      <div>
        <strong>{name}</strong>
        {children}
      </div>
    </div>
  );
}

export function GroupChat() {
  const [selected, select] = useState(0);
  const answer = answers[selected];
  return (
    <div className={styles.chat} role="group" aria-label="Sample group chat">
      <div className={styles.chatTitle}>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <path d="M3 8h19M2 16h19M10 3 6 21M18 3l-4 18" />
        </svg>
        Poster project
        <small>Sample chat</small>
      </div>
      <div className={styles.prompts}>
        {answers.map(({ name, question }, i) => (
          <button key={name} type="button" aria-pressed={i === selected} onClick={() => select(i)}>
            <b>@{name}</b> {question}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <Message name={answer.name}>{answer.reply}</Message>
      </div>
    </div>
  );
}

const schedules = [
  { label: "Weekdays", days: [0, 1, 2, 3, 4] },
  { label: "Mondays", days: [0] },
  { label: "Every day", days: [0, 1, 2, 3, 4, 5, 6] },
];
export function Routine() {
  const [schedule, setSchedule] = useState(schedules[0]);
  return (
    <div className={styles.routine} role="group" aria-label="Sample routine">
      <div className={styles.time}>
        8:00 <span>AM</span>
      </div>
      <div className={styles.days} aria-hidden="true">
        {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
          <span key={i} data-active={schedule.days.includes(i)}>
            {day}
          </span>
        ))}
      </div>
      <div className={styles.options}>
        {schedules.map((s) => (
          <button key={s.label} type="button" onClick={() => setSchedule(s)} aria-pressed={schedule === s}>
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
