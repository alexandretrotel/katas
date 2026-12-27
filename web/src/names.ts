export type Kata = (typeof KATAS)[number];

const TOPICS: Record<string, string> = {
  node: "Node.js",
  react: "React",
  rust: "Rust",
  postgres: "Postgres",
};

const ACRONYMS = /\b(cli|csv|fs|http|io|jsx|mvcc|os|tcp|ttl|url|wal)\b/gi;

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export function describe({ id, name }: Kata) {
  const [level = "", topic = ""] = id.split("/");
  return {
    folder: `${level}/${topic}`,
    level: capitalize(level.replace(/^\d+-/, "")),
    topic: TOPICS[topic] ?? topic,
    title: capitalize(name.replace(/^[a-z]?\d+[-_]/, "").replace(/[-_]/g, " ")).replace(
      ACRONYMS,
      (word) => word.toUpperCase(),
    ),
  };
}
