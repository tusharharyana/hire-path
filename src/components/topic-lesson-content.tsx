"use client";

import { ReactNode } from "react";
import { CodeBlock } from "@/components/code-block";

/** Format lightweight Markdown used in lesson copy without adding a runtime dependency. */
function InlineText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).filter(Boolean);
  return <>{parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={index} className="rounded-md border border-primary/15 bg-primary/5 px-1.5 py-0.5 font-mono text-[0.9em] text-primary">{part.slice(1, -1)}</code>;
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>;
    }
    return <span key={index}>{part}</span>;
  })}</>;
}

/**
 * Parsed block types from lesson content paragraphs
 */
export type ContentBlock =
  | { kind: "text"; text: string }
  | { kind: "question"; text: string }
  | { kind: "bullets"; items: string[] }
  | { kind: "code"; code: string; language?: string }
  | { kind: "heading"; text: string; isDivider?: boolean }
  | { kind: "label"; text: string }
  | { kind: "divider" };

/**
 * Parse paragraphs array into structured blocks for rendering.
 * Handles: questions (ending with "?"), bullet lists (starting with "- "),
 * code blocks (```lang...```), headings (starting with "**" or "---"),
 * labels (standalone lines followed by bullets), dividers (empty strings).
 */
export function parseParagraphs(paragraphs: string[]): ContentBlock[] {
  const blocks: ContentBlock[] = [];
  let i = 0;
  let bulletItems: string[] = [];

  const flushBullets = () => {
    if (bulletItems.length > 0) {
      blocks.push({ kind: "bullets", items: bulletItems });
      bulletItems = [];
    }
  };

  while (i < paragraphs.length) {
    const raw = paragraphs[i];
    // Bullet list items
    if (raw.startsWith("- ")) {
      bulletItems.push(raw.slice(2).trim());
      i++;
      continue;
    }
    flushBullets();

    const p = raw.trim();
    // Empty line → divider
    if (p === "") {
      blocks.push({ kind: "divider" });
      i++;
      continue;
    }

    // Code block: ```lang\ncode\n```
    if (p.includes("```")) {
      const m = p.match(/```(\w*)\n([\s\S]*?)```/);
      if (m) {
        blocks.push({ kind: "code", code: m[2], language: m[1] || undefined });
      }
      i++;
      continue;
    }

    // Question: ends with "?"
    if (p.endsWith("?")) {
      if (/^(what|why|where|when|how|which|who)\b/i.test(p)) {
        blocks.push({ kind: "question", text: p });
      } else {
        blocks.push({ kind: "text", text: p });
      }
      i++;
      continue;
    }

    // Heading: starts with "**" or is "---"
    if (p.startsWith("**") || p === "---") {
      blocks.push({
        kind: "heading",
        text: p,
        isDivider: p === "---",
      });
      i++;
      continue;
    }

    // Label detection: if next non-empty paragraph starts with "- ", this is a label
    let j = i + 1;
    while (j < paragraphs.length && paragraphs[j].trim() === "") j++;
    if (j < paragraphs.length && paragraphs[j].startsWith("- ")) {
      blocks.push({ kind: "label", text: p });
      i++;
      continue;
    }

    // Default: plain text paragraph
    blocks.push({ kind: "text", text: p });
    i++;
  }
  flushBullets();
  return blocks;
}

/**
 * Render a single content block to JSX
 */
function renderBlock(block: ContentBlock, index: number): ReactNode {
  const key = `block-${index}`;

  switch (block.kind) {
    case "text":
      return (
        <p key={key} className="text-sm leading-relaxed text-foreground/90">
          <InlineText text={block.text} />
        </p>
      );

    case "question":
      return (
        <p
          key={key}
          className="font-semibold text-foreground text-sm leading-relaxed"
        >
          <InlineText text={block.text} />
        </p>
      );

    case "bullets":
      return (
        <ul key={key} className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-foreground/90">
          {block.items.map((item, j) => (
            <li key={j}><InlineText text={item} /></li>
          ))}
        </ul>
      );

    case "code":
      return (
        <CodeBlock key={key} language={block.language ?? "code"} code={block.code} />
      );

    case "heading":
      if (block.isDivider) {
        return <hr key={key} className="my-6 border-border" />;
      }
      return (
        <p
          key={key}
          className="border-l-2 border-primary/50 pl-3 text-sm font-semibold tracking-tight text-foreground"
        >
          <InlineText text={block.text.replace(/\*\*/g, "")} />
        </p>
      );

    case "label":
      return (
        <p key={key} className="font-semibold text-sm text-foreground">
          <InlineText text={block.text} />
        </p>
      );

    case "divider":
      return <hr key={key} className="my-4 border-border/50" />;
  }
}

/**
 * ContentBlocks component - renders an array of paragraphs with proper formatting
 */
export function ContentBlocks({ paragraphs }: { paragraphs: string[] }) {
  const blocks = parseParagraphs(paragraphs);
  return (
    <div className="space-y-4 [&>p]:leading-7 [&>ul]:my-1">
      {blocks.map((block, i) => renderBlock(block, i))}
    </div>
  );
}
