import type { Post } from "@/config/posts";

type Sections = Post["sections"];

/** Turns what the writer typed into headed sections of paragraphs. */
export function parseBody(body: string): Sections {
  const sections: Sections = [];
  let paragraph: string[] = [];
  const current = () => {
    if (!sections.length) sections.push({ heading: "", text: [] });
    return sections[sections.length - 1];
  };
  const flush = () => {
    if (paragraph.length) current().text.push(paragraph.join(" "));
    paragraph = [];
  };

  for (const raw of body.split(/\r?\n/)) {
    const line = raw.trim();
    if (line.startsWith("## ")) {
      flush();
      sections.push({ heading: line.slice(3).trim(), text: [] });
    } else if (line) {
      paragraph.push(line);
    } else {
      flush();
    }
  }
  flush();
  return sections;
}

export const formatBody = (sections: Sections) =>
  sections
    .map((section) =>
      [section.heading && `## ${section.heading}`, ...section.text]
        .filter(Boolean)
        .join("\n\n"),
    )
    .join("\n\n");
