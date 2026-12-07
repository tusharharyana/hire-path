"use client";

import type { Editor } from "@tiptap/core";
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Code,
  Highlighter,
  Heading1,
  Heading2,
  Heading3,
  Heading4,
  List,
  ListOrdered,
  Quote,
  Minus,
  CodeSquare,
  Link as LinkIcon,
  Eraser,
} from "lucide-react";

interface Props {
  editor: Editor;
  onAlign?: (align: "left" | "center" | "right" | "justify") => void;
}

const TEXT_COLORS = ["red", "blue", "green", "purple"];
const BG_COLORS = ["yellow", "green", "blue", "pink"];

export default function EditorToolbar({ editor, onAlign }: Props) {
  if (!editor) return null;

  const run = (fn: () => void) => () => fn();

  return (
    <div className="flex flex-wrap items-center gap-1 rounded-xl border border-border/80 bg-card p-1 shadow-sm">
      {/* Text formatting */}
      <button type="button" title="Bold (Ctrl+B)" onClick={run(() => editor.chain().toggleBold().focus().run())} className="rounded-md p-1.5 hover:bg-muted">
        <Bold className="h-4 w-4" aria-hidden="true" />
      </button>
      <button type="button" title="Italic (Ctrl+I)" onClick={run(() => editor.chain().toggleItalic().focus().run())} className="rounded-md p-1.5 hover:bg-muted">
        <Italic className="h-4 w-4" aria-hidden="true" />
      </button>
      <button type="button" title="Underline" onClick={run(() => editor.chain().toggleUnderline().focus().run())} className="rounded-md p-1.5 hover:bg-muted">
        <Underline className="h-4 w-4" aria-hidden="true" />
      </button>
      <button type="button" title="Strikethrough" onClick={run(() => editor.chain().toggleStrike().focus().run())} className="rounded-md p-1.5 hover:bg-muted">
        <Strikethrough className="h-4 w-4" aria-hidden="true" />
      </button>
      <button type="button" title="Inline code" onClick={run(() => editor.chain().toggleCode().focus().run())} className="rounded-md p-1.5 hover:bg-muted">
        <Code className="h-4 w-4" aria-hidden="true" />
      </button>
      <button type="button" title="Highlight" onClick={run(() => editor.chain().toggleHighlight().focus().run())} className="rounded-md p-1.5 hover:bg-muted">
        <Highlighter className="h-4 w-4" aria-hidden="true" />
      </button>
      <button type="button" title="Clear formatting" onClick={run(() => editor.chain().unsetAllMarks().focus().run())} className="rounded-md p-1.5 hover:bg-muted">
        <Eraser className="h-4 w-4" aria-hidden="true" />
      </button>
      <span className="mx-1 h-6 w-px bg-border" />
      {/* Headings */}
      <button type="button" title="Heading 1" onClick={run(() => editor.chain().setHeading({ level: 1 }).focus().run())} className="rounded-md p-1.5 hover:bg-muted">
        <Heading1 className="h-4 w-4" aria-hidden="true" />
      </button>
      <button type="button" title="Heading 2" onClick={run(() => editor.chain().setHeading({ level: 2 }).focus().run())} className="rounded-md p-1.5 hover:bg-muted">
        <Heading2 className="h-4 w-4" aria-hidden="true" />
      </button>
      <button type="button" title="Heading 3" onClick={run(() => editor.chain().setHeading({ level: 3 }).focus().run())} className="rounded-md p-1.5 hover:bg-muted">
        <Heading3 className="h-4 w-4" aria-hidden="true" />
      </button>
      <button type="button" title="Heading 4" onClick={run(() => editor.chain().setHeading({ level: 4 }).focus().run())} className="rounded-md p-1.5 hover:bg-muted">
        <Heading4 className="h-4 w-4" aria-hidden="true" />
      </button>
      <span className="mx-1 h-6 w-px bg-border" />
      {/* Lists */}
      <button type="button" title="Bullet list" onClick={run(() => editor.chain().toggleBulletList().focus().run())} className="rounded-md p-1.5 hover:bg-muted">
        <List className="h-4 w-4" aria-hidden="true" />
      </button>
      <button type="button" title="Numbered list" onClick={run(() => editor.chain().toggleOrderedList().focus().run())} className="rounded-md p-1.5 hover:bg-muted">
        <ListOrdered className="h-4 w-4" aria-hidden="true" />
      </button>
      <span className="mx-1 h-6 w-px bg-border" />
      {/* Blocks */}
      <button type="button" title="Blockquote" onClick={run(() => editor.chain().toggleBlockquote().focus().run())} className="rounded-md p-1.5 hover:bg-muted">
        <Quote className="h-4 w-4" aria-hidden="true" />
      </button>
      <button type="button" title="Horizontal rule" onClick={run(() => editor.chain().setHorizontalRule().focus().run())} className="rounded-md p-1.5 hover:bg-muted">
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>
      <button type="button" title="Code block" onClick={run(() => editor.chain().toggleCodeBlock().focus().run())} className="rounded-md p-1.5 hover:bg-muted">
        <CodeSquare className="h-4 w-4" aria-hidden="true" />
      </button>
      <span className="mx-1 h-6 w-px bg-border" />
      {/* Table row/column insertion (works when the cursor is inside a table) */}
      <button type="button" title="Add row above" onClick={run(() => editor.chain().addRowBefore().focus().run())} className="rounded-md p-1.5 hover:bg-muted text-xs">↑</button>
      <button type="button" title="Add row below" onClick={run(() => editor.chain().addRowAfter().focus().run())} className="rounded-md p-1.5 hover:bg-muted text-xs">↓</button>
      <button type="button" title="Add column left" onClick={run(() => editor.chain().addColumnBefore().focus().run())} className="rounded-md p-1.5 hover:bg-muted text-xs">←</button>
      <button type="button" title="Add column right" onClick={run(() => editor.chain().addColumnAfter().focus().run())} className="rounded-md p-1.5 hover:bg-muted text-xs">→</button>
      <button type="button" title="Delete row" onClick={run(() => editor.chain().deleteRow().focus().run())} className="rounded-md p-1.5 hover:bg-muted text-xs">⌫row</button>
      <button type="button" title="Delete column" onClick={run(() => editor.chain().deleteColumn().focus().run())} className="rounded-md p-1.5 hover:bg-muted text-xs">⌫col</button>
      <span className="mx-1 h-6 w-px bg-border" />
      {/* Links */}
      <button type="button" title="Link" onClick={run(() => editor.chain().toggleLink().focus().run())} className="rounded-md p-1.5 hover:bg-muted">
        <LinkIcon className="h-4 w-4" aria-hidden="true" />
      </button>
      <span className="mx-1 h-6 w-px bg-border" />
      {/* Text color and background */}
      <div className="flex items-center gap-1" title="Text color">
        {TEXT_COLORS.map((c) => (
          <button
            key={c}
            type="button"
            title={`Text color ${c}`}
            onClick={run(() => editor.chain().setColor(c).focus().run())}
            className="h-5 w-5 rounded-full border border-border"
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
      <div className="flex items-center gap-1 ml-2" title="Background color">
        {BG_COLORS.map((c) => (
          <button
            key={c}
            type="button"
            title={`Background color ${c}`}
            onClick={run(() => editor.chain().setBackgroundColor(c).focus().run())}
            className="h-5 w-5 rounded-full border border-border"
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
      <span className="mx-1 h-6 w-px bg-border" />
      {/* Alignment */}
      <div className="flex items-center gap-1">
        {(["left", "center", "right", "justify"] as const).map((a) => (
          <button
            key={a}
            type="button"
            title={`Align ${a}`}
            onClick={run(() => onAlign?.(a))}
            className="rounded-md px-2 py-1 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {a[0].toUpperCase() + a.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
}
