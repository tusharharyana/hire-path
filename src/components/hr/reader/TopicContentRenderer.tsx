"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import { tiptapExtensions } from "@/lib/hr/tiptap-extensions";

interface Props {
  content?: unknown;
}

// Read-only renderer for stored Tiptap JSON documents.
// Uses the same editor extensions so every node type (headings, lists,
// code blocks, tables, links, images, text styles, highlights) renders
// identically to the editing experience. No editing UI is rendered.
export default function TopicContentRenderer({ content }: Props) {
  const editor = useEditor({
    extensions: tiptapExtensions,
    content: (content as any) ?? undefined,
    editable: false,
  });
  return (
    <div className="overflow-x-auto">
      {editor ? <EditorContent editor={editor} /> : null}
    </div>
  );
}
