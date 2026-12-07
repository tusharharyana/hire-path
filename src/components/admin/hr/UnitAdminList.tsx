"use client";

import { useState } from "react";
import Link from "next/link";
import { createUnit, deleteUnit, setUnitStatus, updateUnit } from "@/lib/hr/actions";
import type { HrUnit } from "@/lib/hr/queries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Props {
  units: HrUnit[];
  domainId: number;
  domainSlug: string;
  topicCounts: Record<number, number>;
}

interface FormState {
  name: string;
  slug: string;
  description: string;
  position: string;
  status: "draft" | "published";
}

const emptyForm: FormState = { name: "", slug: "", description: "", position: "0", status: "draft" };

export default function UnitAdminList({ units, domainId, domainSlug, topicCounts }: Props) {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(null);
    setError(null);
    try {
      const result = await createUnit({
        name: form.name,
        slug: form.slug || undefined,
        description: form.description || undefined,
        position: Number(form.position) || undefined,
        domainId,
        status: form.status,
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setMessage(`Unit "${result.value.title}" created.`);
      setForm(emptyForm);
    } catch (err: any) {
      setError(err?.message ?? "Failed to create unit");
    }
  }

  async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(null);
    setError(null);
    if (editingId === null) return;
    try {
      const result = await updateUnit(editingId, {
        name: form.name,
        slug: form.slug || undefined,
        description: form.description || undefined,
        position: Number(form.position) || undefined,
        domainId,
        status: form.status,
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setMessage(`Unit "${result.value.title}" updated.`);
      setEditingId(null);
    } catch (err: any) {
      setError(err?.message ?? "Failed to update unit");
    }
  }

  async function handleDelete(id: number, title: string) {
    if (!window.confirm(`Delete unit "${title}"? Its topics and content will also be deleted.`)) return;
    try {
      const result = await deleteUnit(id);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setMessage(`Unit "${title}" deleted.`);
    } catch (err: any) {
      setError(err?.message ?? "Failed to delete unit");
    }
  }

  async function handleStatus(id: number, status: "draft" | "published") {
    try {
      const result = await setUnitStatus(id, status);
      if (!result.ok) setError(result.error);
    } catch (err: any) {
      setError(err?.message ?? "Failed to update status");
    }
  }

  return (
    <div className="space-y-6">
      <Card className="p-6 rounded-2xl border-border/80 shadow-sm">
        <h2 className="text-lg font-semibold tracking-tight">Create unit</h2>
        <form onSubmit={handleCreate} className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium">Name</label>
            <Input value={form.name} onChange={(e) => set("name", e.target.value)} required />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Slug (optional)</label>
            <Input value={form.slug} onChange={(e) => set("slug", e.target.value)} placeholder="auto-generated" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Description (optional)</label>
            <Input value={form.description} onChange={(e) => set("description", e.target.value)} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Position</label>
            <Input type="number" value={form.position} onChange={(e) => set("position", e.target.value)} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Status</label>
            <select value={form.status} onChange={(e) => set("status", e.target.value as "draft" | "published")}>
              <option value="draft">draft</option>
              <option value="published">published</option>
            </select>
          </div>
          <div className="flex items-end">
            <Button type="submit">Create</Button>
          </div>
        </form>
      </Card>

      {message && <p className="text-sm text-emerald-600">{message}</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="space-y-3">
        {units.length === 0 && <p className="text-sm text-muted-foreground">No units yet.</p>}
        {units.map((unit) => {
          const isEditing = editingId === unit.id;
          return (
            <Card key={unit.id} className="p-5 rounded-2xl border-border/80 shadow-sm">
              {isEditing ? (
                <form onSubmit={handleUpdate} className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Name</label>
                      <Input value={form.name} onChange={(e) => set("name", e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Description (optional)</label>
                      <Input value={form.description} onChange={(e) => set("description", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Position</label>
                      <Input type="number" value={form.position} onChange={(e) => set("position", e.target.value)} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Status</label>
                      <select value={form.status} onChange={(e) => set("status", e.target.value as "draft" | "published")}>
                        <option value="draft">draft</option>
                        <option value="published">published</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit">Save</Button>
                    <Button type="button" variant="outline" onClick={() => setEditingId(null)}>Cancel</Button>
                  </div>
                </form>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold">
                      <Link href={`/admin/hackerrank/domains/${domainSlug}/units/${unit.slug}`} className="hover:text-primary transition-colors">{unit.title}</Link>
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{unit.description || "—"}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{topicCounts[unit.id] ?? 0} topics</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", unit.status === "published" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300" : "bg-muted text-muted-foreground")}>
                      {unit.status}
                    </span>
                    <Button variant="outline" size="sm" onClick={() => { setEditingId(unit.id); setForm({ name: unit.title, slug: unit.slug, description: unit.description ?? "", position: String(unit.position), status: unit.status }); }}>
                      Edit
                    </Button>
                    {unit.status === "published" ? (
                      <Button variant="outline" size="sm" onClick={() => handleStatus(unit.id, "draft")}>Unpublish</Button>
                    ) : (
                      <Button variant="outline" size="sm" onClick={() => handleStatus(unit.id, "published")}>Publish</Button>
                    )}
                    <Button variant="destructive" size="sm" onClick={() => handleDelete(unit.id, unit.title)}>Delete</Button>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
