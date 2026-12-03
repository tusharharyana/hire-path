import type { RoadmapPhase } from "@/types";

export const roadmap: RoadmapPhase[] = [
  {
    id: "beginner",
    name: "Beginner (Foundation)",
    description:
      "Build strong fundamentals in programming, data structures, and basic CS concepts. Focus on syntax, basic problem-solving, and understanding core concepts.",
    topicIds: [
      "t1-programming-language-foundations",
      "t2-arrays-strings",
      "t3-linked-lists",
      "t4-stacks-queues",
      "t12-dbms-concepts",
      "t13-sql-hands-on",
      "t17-oop-design",
      "t21-web-fundamentals-frontend",
      "t23-version-control",
      "t25-linux-shell",
      "t28-digital-computer-org",
    ],
  },
  {
    id: "intermediate",
    name: "Intermediate (Core Topics)",
    description:
      "Master core algorithms, system design basics, full-stack development, and operating systems. Start practicing interview questions and building projects.",
    topicIds: [
      "t5-hashing",
      "t6-trees",
      "t7-heaps-priority-queues",
      "t8-graphs",
      "t9-tries",
      "t10-algorithm-design-daa",
      "t11-competitive-coding",
      "t14-transactions-indexing",
      "t15-data-analysis-sql",
      "t16-nosql",
      "t18-low-level-design",
      "t19-high-level-design",
      "t22-back-end-apis",
      "t24-operating-systems",
      "t26-computer-networks",
      "t27-security-basics",
      "t29-cloud-fundamentals",
      "t33-python-data-ml",
    ],
  },
  {
    id: "advanced",
    name: "Advanced (Interview Ready)",
    description:
      "Deep dive into system design, cloud/DevOps, ML/GenAI, and interview preparation. Build portfolio projects and practice mock interviews.",
    topicIds: [
      "t20-project-design",
      "t30-containers-orchestration",
      "t31-devops-practices",
      "t32-cloud-hands-on",
      "t34-machine-learning",
      "t35-deep-learning",
      "t36-generative-ai-llm",
      "t37-ml-genai-hands-on",
    ],
  },
];
