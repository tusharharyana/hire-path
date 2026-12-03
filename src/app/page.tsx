"use client";

import { useProgress } from "@/hooks/use-progress";
import Link from "next/link";
import {
  Grid,
  ArrowUpAZ,
  Menu,
  Search,
  ExternalLink,
} from "lucide-react";
import React from "react";

export default function Dashboard() {
  const progress = useProgress();

  const allTopicIds = [
    "t1-programming-language-foundations",
    "t2-arrays-strings",
    "t3-linked-lists",
    "t4-stacks-queues",
    "t5-hashing",
    "t6-trees",
    "t7-heaps-priority-queues",
    "t8-graphs",
    "t9-tries",
    "t10-algorithm-design-daa",
    "t11-competitive-coding",
    "t12-dbms-concepts",
    "t13-sql-hands-on",
    "t14-transactions-indexing",
    "t15-data-analysis-sql",
    "t16-nosql",
    "t17-oop-design",
    "t18-low-level-design",
    "t19-high-level-design",
    "t20-project-design",
    "t21-web-fundamentals-frontend",
    "t22-back-end-apis",
    "t23-version-control",
    "t24-operating-systems",
    "t25-linux-shell",
    "t26-computer-networks",
    "t27-security-basics",
    "t28-digital-computer-organisation",
    "t29-cloud-fundamentals",
    "t30-containers-orchestration",
    "t31-devops-practices",
    "t32-cloud-hands-on",
    "t33-python-data-ml",
    "t34-machine-learning",
    "t35-deep-learning",
    "t36-generative-ai-llm",
    "t37-ml-genai-hands-on",
  ];

  const completedCount = progress.getCompletedCount();
  const total = allTopicIds.length;
  const overallProgress = progress.getProgressPercentage(total);

  const recentFeedback = [
    { company: "Blue Yonder", text: "Asked: Sliding Window Maximum, SQL MCQs", type: "experience" },
    { company: "KPMG India", text: "Asked: Linked list reversal, GenAI questions", type: "experience" },
  ];

  return (
    <main className="flex-1 bg-background min-h-screen py-8 px-4 md:px-6">
      <div className="max-w-7xl mx-auto">
        <section className="mb-8 p-6 rounded-lg border border-border bg-card">
          <h2 className="text-2xl font-bold mb-4">Welcome to Placement Prep</h2>
          <p className="text-muted-foreground text-lg">
            Prepare for technical interviews and assessments across 7 domains. Use the sidebar to navigate subjects, track your progress, and access practice questions.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="p-4 rounded-lg border border-border bg-card">
            <p className="text-xs text-muted-foreground mb-1">Overall Progress</p>
            <p className="text-3xl font-bold text-primary">{overallProgress}%</p>
            <p className="text-xs text-muted-foreground">
              {completedCount.topics} of {total} topics completed
            </p>
          </div>
          <div className="p-4 rounded-lg border border-border bg-card">
            <p className="text-xs text-muted-foreground mb-1">Solved Questions</p>
            <p className="text-3xl font-bold text-primary">{completedCount.questions}</p>
            <p className="text-xs text-muted-foreground">Questions marked as solved</p>
          </div>
          <div className="p-4 rounded-lg border border-border bg-card">
            <p className="text-xs text-muted-foreground mb-1">Bookmarked</p>
            <p className="text-3xl font-bold text-primary">{completedCount.questions}</p>
            <p className="text-xs text-muted-foreground">Saved questions</p>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <div className="p-4 rounded-lg border border-border bg-card">
            <Menu className="h-5 w-5 text-primary mb-2 inline-block" aria-hidden="true" />
            <h3 className="font-medium mb-2">Start with Programming Fundamentals</h3>
            <p className="text-sm text-muted-foreground">
              Master data types, operators, control flow, and recursion
            </p>
          </div>
          <div className="p-4 rounded-lg border border-border bg-card">
            <Menu className="h-5 w-5 text-primary mb-2 inline-block" aria-hidden="true" />
            <h3 className="font-medium mb-2">Learn SQL Fundamentals</h3>
            <p className="text-sm text-muted-foreground">
              Practice joins, aggregations, and window functions
            </p>
          </div>
          <div className="p-4 rounded-lg border border-border bg-card">
            <Menu className="h-5 w-5 text-primary mb-2 inline-block" aria-hidden="true" />
            <h3 className="font-medium mb-2">System Design Basics</h3>
            <p className="text-sm text-muted-foreground">
              Learn LLD and HLD patterns for interviews
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Link
            href="/subjects"
            className="group p-4 rounded-lg border border-border bg-card hover:border-primary transition-colors"
          >
            <div className="flex items-start gap-3">
              <Grid className="h-6 w-6 text-primary flex-shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h4 className="font-medium">Subjects</h4>
                <p className="text-xs text-muted-foreground">7 technical domains</p>
              </div>
            </div>
          </Link>
          <Link
            href="/roadmap"
            className="group p-4 rounded-lg border border-border bg-card hover:border-primary transition-colors"
          >
            <div className="flex items-start gap-3">
              <ArrowUpAZ className="h-6 w-6 text-primary flex-shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h4 className="font-medium">Roadmap</h4>
                <p className="text-xs text-muted-foreground">Beginner → Intermediate → Advanced</p>
              </div>
            </div>
          </Link>
          <Link
            href="/questions"
            className="group p-4 rounded-lg border border-border bg-card hover:border-primary transition-colors"
          >
            <div className="flex items-start gap-3">
              <Menu className="h-6 w-6 text-primary flex-shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h4 className="font-medium">Practice Questions</h4>
                <p className="text-xs text-muted-foreground">12 coding & SQL questions</p>
              </div>
            </div>
          </Link>
          <Link
            href="/resources"
            className="group p-4 rounded-lg border border-border bg-card hover:border-primary transition-colors"
          >
            <div className="flex items-start gap-3">
              <Search className="h-6 w-6 text-primary flex-shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h4 className="font-medium">Resources</h4>
                <p className="text-xs text-muted-foreground">Verified learning links</p>
              </div>
            </div>
          </Link>
          <Link
            href="/companies"
            className="group p-4 rounded-lg border border-border bg-card hover:border-primary transition-colors"
          >
            <div className="flex items-start gap-3">
              <ExternalLink className="h-6 w-6 text-primary flex-shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h4 className="font-medium">Companies</h4>
                <p className="text-xs text-muted-foreground">Company asked topics</p>
              </div>
            </div>
          </Link>
        </section>

        <section className="mt-8 p-6 rounded-lg border border-border bg-card">
          <h3 className="text-xl font-bold mb-4">Recent Student Experiences</h3>
          <div className="space-y-3 text-sm">
            {recentFeedback.map((item) => (
              <div key={item.company} className="p-3 rounded bg-muted">
                <p className="font-medium text-primary">{item.company}</p>
                <p className="text-muted-foreground line-clamp-2">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}