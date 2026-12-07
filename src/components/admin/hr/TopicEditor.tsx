"use client";

import { useMemo, useState } from "react";
import { saveTopicContent, setTopicStatus } from "@/lib/hr/actions";
import type { HrDomain, HrTopic, HrUnit } from "@/lib/hr/queries";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import TiptapEditor from "@/components/hr/editor/TopicEditor";
import TopicContentRenderer from "@/components/hr/reader/TopicContentRenderer";

interface Props {
  topic: HrTopic;
  domain: HrDomain;
  unit: HrUnit;
  initialContent: unknown;
}

export default function TopicEditor({ topic, domain, unit, initialContent }: Props) {
  const [doc, setDoc] = useState<unknown>(initialContent ?? null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState(false);

  // Warn when the editor has unsaved changes.
  const hasUnsavedChanges = useMemo(() => {
    if (doc === null || doc === undefined) return false;
    if (initialContent === null || initialContent === undefined) return true;
    return JSON.stringify(doc) !== JSON.stringify(initialContent);
  }, [doc, initialContent]);

  async function handleSaveDraft() {
    setBusy(true);
    setMessage(null);
    setError(null);
    try {
      if (doc === null || doc === undefined) {
        setError("Content is not available yet.");
        return;
      }
      const result = await saveTopicContent({ topicId: topic.id, contentJson: doc });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setMessage(`Draft saved (${result.value.contentVersion} version).`);
    } catch (err: any) {
      setError(err?.message ?? "Failed to save content");
    } finally {
      setBusy(false);
    }
  }

  async function handlePublish() {
    setBusy(true);
    setMessage(null);
    setError(null);
    try {
      if (doc === null || doc === undefined) {
        setError("Content is not available yet.");
        return;
      }
      const saveResult = await saveTopicContent({ topicId: topic.id, contentJson: doc, publish: true });
      if (!saveResult.ok) {
        setError(saveResult.error);
        return;
      }
      const statusResult = await setTopicStatus(topic.id, "published");
      if (!statusResult.ok) {
        setError(statusResult.error);
        return;
      }
      setMessage(`Topic "${topic.title}" published.`);
    } catch (err: any) {
      setError(err?.message ?? "Failed to publish");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Topic information */}
      <Card className="p-6 rounded-2xl border-border/80 shadow-sm">
        <h2 className="text-lg font-semibold tracking-tight">Topic Information</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Title</p>
            <p className="text-sm font-medium">{topic.title}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground">Description</p>
            <p className="text-sm text-muted-foreground">{topic.description || "—"}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground">Parent domain</p>
            <p className="text-sm">{domain.name}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground">Parent unit</p>
            <p className="text-sm">{unit.title}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground">Status</p>
            <p className="text-sm">{topic.status}</p>
          </div>
        </div>
      </Card>

      {/* Content editor */}
      <Card className="p-6 rounded-2xl border-border/80 shadow-sm">
        <h2 className="text-lg font-semibold tracking-tight">Content Editor</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Edit the content with the Tiptap rich text editor. Save Draft stores the current content as a draft; Publish also marks the topic as published.
        </p>
        <div className="mt-4">
          {preview ? (
            <TopicContentRenderer content={doc} />
          ) : (
            <TiptapEditor initialContent={initialContent} onChange={setDoc} editable />
          )}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button onClick={handleSaveDraft} disabled={busy}>Save Draft</Button>
          <Button variant="outline" onClick={handlePublish} disabled={busy}>Publish</Button>
          <Button variant={preview ? "default" : "outline"} onClick={() => setPreview((p) => !p)}>
            {preview ? "Edit" : "Preview"}
          </Button>
        </div>
        {hasUnsavedChanges && (
          <p className="mt-3 text-sm text-amber-600">You have unsaved changes.</p>
        )}
        {message && <p className="mt-3 text-sm text-emerald-600">{message}</p>}
        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      </Card>
    </div>
  );
}
