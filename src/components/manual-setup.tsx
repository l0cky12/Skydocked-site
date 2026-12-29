"use client";

import { useRef, useState } from "react";

export function ManualSetup({ name, instructions }: { name: string; instructions: string }) {
  const [message, setMessage] = useState("");
  const field = useRef<HTMLTextAreaElement>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(instructions);
      setMessage("Instructions copied.");
    } catch {
      field.current?.focus();
      field.current?.select();
      setMessage("Press Ctrl+C or choose Copy to copy the selected text.");
    }
  }

  return (
    <article id="manual-setup">
      <h2>Set up {name} manually</h2>
      <p>
        If your version can’t download this template, choose Create Bot in the sidebar. Give your copy a
        different name and choose Create. Open Manage Bot, paste the text below into Instructions and save.
        This copy stays separate if you add {name} from the catalog later.
      </p>
      <textarea ref={field} aria-label={name + " instructions"} readOnly rows={5} value={instructions} />
      <button className="add" type="button" onClick={copy}>Copy instructions</button>
      <span aria-live="polite">{message}</span>
    </article>
  );
}
