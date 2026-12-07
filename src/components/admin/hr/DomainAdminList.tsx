"use client";

import { useState } from "react";
import Link from "next/link";
import { createDomain, deleteDomain, setDomainStatus, updateDomain } from "@/lib/hr/actions";
import type { HrDomain } from "@/lib/hr/queries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Props {
  domains: HrDomain[];
  counts: Record<number, { units: number; topics: number }>;
}

interface FormState {
  name: string;
  slug: string;
  description: string;
  position: string;
  status: "draft" | "published";
}

const emptyForm: FormState = { name: "", slug: "", description: "", position: "0", status: "draft" };

export default function DomainAdminList({ domains, counts }: Props) {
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
      const result = await createDomain({
        name: form.name,
        slug: form.slug || undefined,
        description: form.description || undefined,
        position: Number(form.position) || undefined,
        status: form.status,
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setMessage(`Domain "${result.value.name}" created.`);
      setForm(emptyForm);
    } catch (err: any) {
      setError(err?.message ?? "Failed to create domain");
    }
  }

  async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(null);
    setError(null);
    if (editingId === null) return;
    try {
      const result = await updateDomain(editingId, {
        name: form.name,
        slug: form.slug || undefined,
        description: form.description || undefined,
        position: Number(form.position) || undefined,
        status: form.status,
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setMessage(`Domain "${result.value.name}" updated.`);
      setEditingId(null);
    } catch (err: any) {
      setError(err?.message ?? "Failed to update domain");
    }
  }

  async function handleDelete(id: number, name: string) {
    if (!window.confirm(`Delete domain "${name}"? Its units, topics and content will also be deleted.`)) return;
    try {
      const result = await deleteDomain(id);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setMessage(`Domain "${name}" deleted.`);
    } catch (err: any) {
      setError(err?.message ?? "Failed to delete domain");
    }
  }

  async function handleStatus(id: number, status: "draft" | "published") {
    try {
      const result = await setDomainStatus(id, status);
      if (!result.ok) setError(result.error);
    } catch (err: any) {
      setError(err?.message ?? "Failed to update status");
    }
  }

  return (
    <div className="space-y-6">
      {/* Create form */}
      <Card className="p-6 rounded-2xl border-border/80 shadow-sm">
        <h2 className="text-lg font-semibold tracking-tight">Create domain</h2>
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

      {/* Messages */}
      {message && <p className="text-sm text-emerald-600">{message}</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}

      {/* Domain list */}
      <div className="space-y-3">
        {domains.length === 0 && (
          <p className="text-sm text-muted-foreground">No domains yet. Create one above.</p>
        )}
        {domains.map((domain) => {
          const isEditing = editingId === domain.id;
          return (
            <Card key={domain.id} className="p-5 rounded-2xl border-border/80 shadow-sm">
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
                      <Link href={`/admin/hackerrank/domains/${domain.slug}`} className="hover:text-primary transition-colors">{domain.name}</Link>
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{domain.description || "—"}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {counts[domain.id]?.units ?? 0} units · {counts[domain.id]?.topics ?? 0} topics
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={cn("rounded-full px-2.5 py-1 text-xs font-semibold", domain.status === "published" ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300" : "bg-muted text-muted-foreground")}>
                      {domain.status}
                    </span>
                    <Button variant="outline" size="sm" onClick={() => { setEditingId(domain.id); setForm({ name: domain.name, slug: domain.slug, description: domain.description ?? "", position: String(domain.position), status: domain.status }); }}>
                      Edit
                    </Button>
                    {domain.status === "published" ? (
                      <Button variant="outline" size="sm" onClick={() => handleStatus(domain.id, "draft")}>Unpublish</Button>
                    ) : (
                      <Button variant="outline" size="sm" onClick={() => handleStatus(domain.id, "published")}>Publish</Button>
                    )}
                    <Button variant="destructive" size="sm" onClick={() => handleDelete(domain.id, domain.name)}>Delete</Button>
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
