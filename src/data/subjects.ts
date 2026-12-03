import type { Subject } from "@/types";

export const subjects: Subject[] = [
  {
    id: "dsa",
    name: "Data Structures & Algorithms",
    shortName: "DSA",
    description:
      "The most asked domain: online coding rounds, 1-3 questions at easy-to-medium level, often in C++, Java or Python.",
    icon: "BarChart3",
    color: "bg-blue-500",
    topicIds: [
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
    ],
  },
  {
    id: "dbms",
    name: "Database Management Systems",
    shortName: "DBMS",
    description:
      "SQL is the second most asked skill: MCQs in the online test, live queries in the interview, and take-home data assignments.",
    icon: "Database",
    color: "bg-emerald-500",
    topicIds: [
      "t12-dbms-concepts",
      "t13-sql-hands-on",
      "t14-transactions-indexing",
      "t15-data-analysis-sql",
      "t16-nosql",
    ],
  },
  {
    id: "sd",
    name: "System Design",
    shortName: "System Design",
    description:
      "For freshers, system design is asked at a basic level: OOP and low-level design first, then simple high-level design of a known app.",
    icon: "Network",
    color: "bg-violet-500",
    topicIds: [
      "t17-oop-design",
      "t18-low-level-design",
      "t19-high-level-design",
      "t20-project-design",
    ],
  },
  {
    id: "fs",
    name: "Full Stack Development",
    shortName: "Full Stack",
    description:
      "SDE, software engineer and web developer JDs ask for one front-end and one back-end stack (usually MERN or Java Spring Boot / Python Django with React).",
    icon: "Code2",
    color: "bg-amber-500",
    topicIds: [
      "t21-web-fundamentals-frontend",
      "t22-back-end-apis",
      "t23-version-control",
    ],
  },
  {
    id: "oscn",
    name: "Operating Systems & Computer Networks",
    shortName: "OS & CN",
    description:
      "OS and CN are asked as theory questions in the technical interview and as MCQs in the online test.",
    icon: "Cpu",
    color: "bg-rose-500",
    topicIds: [
      "t24-operating-systems",
      "t25-linux-shell",
      "t26-computer-networks",
      "t27-security-basics",
      "t28-digital-computer-organisation",
    ],
  },
  {
    id: "cloud",
    name: "Cloud Computing & DevOps",
    shortName: "Cloud & DevOps",
    description:
      "Cloud is named in almost as many JDs as back-end development, usually as AWS or Azure fundamentals plus Docker and CI/CD.",
    icon: "Cloud",
    color: "bg-sky-500",
    topicIds: [
      "t29-cloud-fundamentals",
      "t30-containers-orchestration",
      "t31-devops-practices",
      "t32-cloud-hands-on",
    ],
  },
  {
    id: "ai",
    name: "Generative AI / LLM / Machine Learning",
    shortName: "GenAI / ML",
    description:
      "AI and GenAI now appear in JDs well beyond data science roles. Interviewers (KPMG, Vehant, Navikenz, Xeno) asked ML basics and RAG / LLM questions even for SDE profiles.",
    icon: "Brain",
    color: "bg-pink-500",
    topicIds: [
      "t33-python-data-ml",
      "t34-machine-learning",
      "t35-deep-learning",
      "t36-generative-ai-llm",
      "t37-ml-genai-hands-on",
    ],
  },
];

export const subjectById: Record<string, Subject> = subjects.reduce(
  (acc, s) => ({ ...acc, [s.id]: s }),
  {} as Record<string, Subject>
);
