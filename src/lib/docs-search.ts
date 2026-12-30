export type SearchEntry = {
  path: string;
  title: string;
  topic: string;
  summary: string;
  keywords: string;
  text: string;
};

/** Words that say nothing about what someone is looking for. */
const filler = new Set(
  (
    "a an and any are at be been but by can can’t cant could did didn’t do does doesn’t doesnt don’t dont for from get " +
    "gets getting had has have he how i i’m im i’ve if in into is isn’t it it’s its just me my of on or our please she " +
    "skydocked so some than that the their them then there these they this to too us want wants was we were what when " +
    "where which who why will with won’t wont would you your"
  ).split(" "),
);

const split = (text: string) =>
  text
    .toLowerCase()
    .replaceAll("'", "’")
    .split(/[^\p{L}\p{N}’]+/u)
    .filter(Boolean);

/** Trims common endings, so “replies” also finds “reply”. */
function stem(word: string) {
  word = word.replace(/’s$/, "");
  if (word.length > 4) word = word.replace(/ies$/, "y").replace(/(ing|ed|es|s|ly)$/, "");
  else if (word.length > 3) word = word.replace(/s$/, "");
  return word.length > 4 ? word.replace(/(.)\1$/, "$1").replace(/[ey]$/, "") : word;
}

/** True when one letter is wrong, missing, extra or swapped with the next one. */
function isTypo(typed: string, word: string) {
  if (Math.abs(typed.length - word.length) > 1) return false;
  let i = 0;
  while (i < typed.length && typed[i] === word[i]) i++;
  const a = typed.slice(i);
  const b = word.slice(i);
  return (
    a.slice(1) === b ||
    a === b.slice(1) ||
    a.slice(1) === b.slice(1) ||
    (a[0] === b[1] && a[1] === b[0] && a.slice(2) === b.slice(2))
  );
}

/** Finds articles for a few words or a whole question. The best match comes first. */
export function createSearch(entries: readonly SearchEntry[]) {
  // A title beats a keyword, and a keyword beats the article’s text.
  const index = entries.map(({ title, keywords, summary, topic, text }) =>
    (
      [
        [8, title],
        [6, keywords],
        [4, summary],
        [3, topic],
        [1, text],
      ] as const
    ).map(([weight, content]) => {
      const words = split(content);
      return { weight, stems: words.map(stem), joined: words.join("") };
    }),
  );
  const known = [
    ...new Set(entries.flatMap(({ title, keywords, summary }) => split(`${title} ${keywords} ${summary}`))),
  ];
  const correct = (word: string) =>
    word.length < 5 || known.some((other) => other.startsWith(word) || stem(other) === stem(word))
      ? word
      : (known.find((other) => other.length > 4 && isTypo(word, other)) ?? word);

  return (query: string): SearchEntry[] => {
    const typed = split(query);
    const useful = typed.filter((word) => !filler.has(word));
    const words = [...new Set((useful.length ? useful : typed).map(correct))];
    const last = words.at(-1);
    const phrase = typed.join("");

    const matches = words.map((word) => {
      const root = stem(word);
      const weights = index.map((fields) =>
        Math.max(
          ...fields.map(({ weight, stems, joined }) => {
            if (stems.includes(root)) return weight;
            // The last word may still be half typed.
            if (word === last && word.length > 1 && stems.some((other) => other.startsWith(word))) return weight * 0.9;
            return word.length > 4 && joined.includes(word) ? weight * 0.8 : 0;
          }),
        ),
      );
      const rarity = Math.log(1 + entries.length / (1 + weights.filter((weight) => weight > 1).length));
      return { weights, rarity };
    });
    const total = matches.reduce((sum, { weights, rarity }) => sum + (weights.some(Boolean) ? rarity : rarity / 2), 0);

    const scored = entries.map((entry, i) => {
      let score = 0;
      let matched = 0;
      for (const { weights, rarity } of matches) {
        score += weights[i] * rarity;
        if (weights[i]) matched += rarity;
      }
      const wholePhrase = typed.length > 1 && index[i][0].joined.includes(phrase);
      return { entry, score: total ? (score * matched * (wholePhrase ? 1.5 : 1)) / total : 0 };
    });
    const best = Math.max(...scored.map(({ score }) => score));
    return scored
      .filter(({ score }) => score > best * 0.3)
      .sort((a, b) => b.score - a.score)
      .map(({ entry }) => entry);
  };
}

function highlighter(query: string) {
  const words = split(query).filter((word) => word.length > 2 && !filler.has(word));
  return words.length ? new RegExp(`(${words.join("|")})`, "gi") : null;
}

/** Splits text so that every second part is something the reader typed. */
export function highlight(text: string, query: string) {
  const typed = highlighter(query);
  return typed ? text.split(typed) : [text];
}

/** The part of the article that contains the words, or its summary if they’re only in the title or keywords. */
export function excerpt({ text, summary }: SearchEntry, query: string) {
  const at = highlighter(query)?.exec(text)?.index;
  if (at === undefined) return summary;
  const start = at > 38 ? Math.min(text.indexOf(" ", at - 38) + 1, at) : 0;
  const end = text.indexOf(" ", start + 112);
  const line = text.slice(start, end < 0 ? undefined : end).replace(/^[^\p{L}\p{N}“]+/u, "");
  return (start ? "…" : "") + line + (end < 0 ? "" : "…");
}
