"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import type { Editor } from "@tiptap/core";
import { useEffect, useState } from "react";
import { tiptapExtensions } from "@/lib/hr/tiptap-extensions";
import EditorToolbar from "./EditorToolbar";

interface Props {
  initialContent?: unknown;
  onChange?: (doc: unknown) => void;
  editable?: boolean;
}

export type Align = "left" | "center" | "right" | "justify";

export default function TopicEditor({ initialContent, onChange, editable = true }: Props) {
  const editor = useEditor({
    extensions: tiptapExtensions,
    content: (initialContent as any) ?? undefined,
    editable,
  });
  const [align, setAlign] = useState<Align>("left");

  // Sync external content changes (e.g., after loading saved JSON).
  useEffect(() => {
    if (!editor || !initialContent) return;
    const current = editor.getJSON();
    if (JSON.stringify(current) !== JSON.stringify(initialContent)) {
      editor.commands.setContent(initialContent as any);
    }
  }, [editor, initialContent]);

  // Propagate editor JSON updates to the parent (used for saving).
  useEffect(() => {
    if (!editor || !onChange) return;
    const handleUpdate = () => {
      onChange(editor.getJSON());
    };
    editor.on("update", handleUpdate);
    return () => {
      editor.off("update", handleUpdate);
    };
  }, [editor, onChange]);

  if (!editor) return null;

  return (
    <div className={`space-y-2 ${align === "left" ? "text-left" : align === "center" ? "text-center" : align === "right" ? "text-right" : "text-justify"}`}>
      {editable && <EditorToolbar editor={editor} onAlign={setAlign} />}
      <EditorContent editor={editor} />
    </div>
  );
}
