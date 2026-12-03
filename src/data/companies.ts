import type { Company } from "@/types";

export const companies: Company[] = [
  // From feedback table and "Companies that asked" lists
  {
    id: "blue-yonder",
    name: "Blue Yonder",
    description:
      "Supply chain and commerce tech company. Asked: Sliding Window Maximum (window size k), SQL MCQs, cloud MCQs, CS aptitude. Students struggled with hidden test cases on the coding question.",
    askedInSubjects: ["dsa", "dbms", "cloud"],
    askedTopics: ["Sliding Window Maximum", "SQL MCQs", "Cloud MCQs"],
    feedbackType: "experience",
    struggle: "Hidden test cases failed on coding question",
  },
  {
    id: "greyb-analytics",
    name: "GreyB Analytics",
    description:
      "Patent research and analytics. Asked: Sliding Window Maximum, SQL, OS and system design in interview, recent technologies. Students struggled with awareness of technologies from the last 2-3 months.",
    askedInSubjects: ["dsa", "dbms", "oscn", "sd"],
    askedTopics: ["Sliding Window Maximum", "SQL", "OS", "System Design"],
    feedbackType: "experience",
    struggle: "Not aware of technologies from the last 2-3 months",
  },
  {
    id: "kpmg-india",
    name: "KPMG India",
    description:
      "Consulting and professional services. Asked: Linked list reversal, medium DSA, GenAI, RAG, LLM, cyber security, cloud, OS, CN, Linux, OOPS, algorithms written on notepad. Students struggled with deep CS fundamentals and project explanation.",
    askedInSubjects: ["dsa", "ai", "oscn", "sd", "cloud"],
    askedTopics: [
      "Linked list reversal",
      "Medium DSA",
      "GenAI",
      "RAG",
      "LLM",
      "Cyber security",
      "Cloud",
      "OS",
      "CN",
      "OOPS",
    ],
    feedbackType: "experience",
    struggle: "Deep CS fundamentals and project explanation",
  },
  {
    id: "vehant-technologies",
    name: "Vehant Technologies",
    description:
      "AI-based video surveillance. Asked: 3 DSA questions (tree right view, counting point pairs, strings, GCD), C++ output prediction, ML basics. Students struggled with C++ output questions and tricky problems.",
    askedInSubjects: ["dsa", "ai"],
    askedTopics: [
      "Tree right view",
      "Counting point pairs",
      "Strings",
      "GCD",
      "C++ output prediction",
      "ML basics",
    ],
    feedbackType: "struggle",
    struggle: "C++ output questions and tricky problems",
  },
  {
    id: "cubastion-consulting",
    name: "Cubastion Consulting",
    description:
      "Consulting services. Asked: DSA, SQL, CN, OS, string reverse, palindromes, trailing zeros in factorial, project deep-dive. Students struggled with explaining projects with confidence.",
    askedInSubjects: ["dsa", "dbms", "oscn", "sd"],
    askedTopics: [
      "DSA",
      "SQL",
      "CN",
      "OS",
      "String reverse",
      "Palindromes",
      "Trailing zeros in factorial",
      "Project deep-dive",
    ],
    feedbackType: "struggle",
    struggle: "Explaining projects with confidence",
  },
  {
    id: "navikenz",
    name: "Navikenz",
    description:
      "AI and data services. Asked: SQL, data engineering basics, AI/ML, DBMS, Python coding, project cross-questioning. Students struggled with project depth.",
    askedInSubjects: ["dsa", "dbms", "ai"],
    askedTopics: [
      "SQL",
      "Data engineering basics",
      "AI/ML",
      "DBMS",
      "Python coding",
      "Project cross-questioning",
    ],
    feedbackType: "struggle",
    struggle: "Project depth",
  },
  {
    id: "xeno-getxeno",
    name: "Xeno (GetXeno)",
    description:
      "Finance automation platform. Asked: Take-home SQL assignment (reconcile a finance metric from raw data), SQL joins, data analysis, ML. Students struggled with assignment not matching what the company wanted.",
    askedInSubjects: ["dbms", "ai"],
    askedTopics: [
      "Take-home SQL assignment",
      "SQL joins",
      "Data analysis",
      "ML",
    ],
    feedbackType: "struggle",
    struggle: "Assignment not matching what the company wanted",
  },
  // Additional companies from "Companies that asked" lists in syllabus
  {
    id: "capgemini",
    name: "Capgemini",
    description:
      "Global consulting and IT services. Asked in: DSA, GenAI / LLM, System Design.",
    askedInSubjects: ["dsa", "ai", "sd"],
    askedTopics: ["DSA", "GenAI", "LLM", "System Design"],
    feedbackType: "experience",
  },
  {
    id: "authbridge",
    name: "AuthBridge",
    description:
      "Identity verification and background checks. Asked in: DSA, DBMS, NoSQL, System Design, Full Stack, ML, Cloud.",
    askedInSubjects: ["dsa", "dbms", "sd", "fs", "ai", "cloud"],
    askedTopics: [
      "DSA",
      "DBMS",
      "NoSQL",
      "System Design",
      "Full Stack",
      "Machine Learning",
      "Cloud",
    ],
    feedbackType: "experience",
  },
  {
    id: "tech-mahindra",
    name: "Tech Mahindra",
    description:
      "IT services and consulting. Asked in: DDA, OOP, Full Stack, DBMS, Cloud, AI/ML.",
    askedInSubjects: ["dsa", "sd", "fs", "dbms", "cloud", "ai"],
    askedTopics: ["DDA", "OOPS", "Full Stack", "DBMS", "Cloud", "AI/ML"],
    feedbackType: "experience",
  },
  {
    id: "hcl-technologies",
    name: "HCL Technologies",
    description:
      "IT services and consulting. Asked in: DDA, OOP, Full Stack, Cloud, ML, OS & CN.",
    askedInSubjects: ["dsa", "sd", "fs", "cloud", "ai", "oscn"],
    askedTopics: ["DDA", "OOPS", "Full Stack", "Cloud", "AI/ML", "OS", "CN"],
    feedbackType: "experience",
  },
  {
    id: "myntra",
    name: "Myntra",
    description:
      "E-commerce fashion platform. Asked in: DDA, OOP, Full Stack, DBMS, ML.",
    askedInSubjects: ["dsa", "sd", "fs", "dbms", "ai"],
    askedTopics: ["DDA", "OOPS", "Full Stack", "DBMS", "Machine Learning"],
    feedbackType: "experience",
  },
  {
    id: "mindsprint-digital",
    name: "Mindsprint Digital",
    description:
      "Digital transformation services. Asked in: Full Stack, System Design, AI/ML.",
    askedInSubjects: ["fs", "sd", "ai"],
    askedTopics: ["Full Stack", "System Design", "AI/ML"],
    feedbackType: "experience",
  },
  {
    id: "sigmoid-analytics",
    name: "Sigmoid Analytics",
    description:
      "Data engineering and AI services. Asked in: DDA, DBMS, Full Stack, System Design, Cloud, AI/ML.",
    askedInSubjects: ["dsa", "dbms", "fs", "sd", "cloud", "ai"],
    askedTopics: [
      "DDA",
      "DBMS",
      "Full Stack",
      "System Design",
      "Cloud",
      "AI/ML",
    ],
    feedbackType: "experience",
  },
  {
    id: "virtusa",
    name: "Virtusa",
    description:
      "IT services and digital engineering. Asked in: DDA, OOP, Full Stack, OS & CN, AI/ML.",
    askedInSubjects: ["dsa", "sd", "fs", "oscn", "ai"],
    askedTopics: ["DDA", "OOPS", "Full Stack", "OS", "CN", "AI/ML"],
    feedbackType: "experience",
  },
  {
    id: "zenmonk-software",
    name: "Zenmonk Software",
    description:
      "Software development services. Asked in: DDA, DBMS, NoSQL, Full Stack, Cloud.",
    askedInSubjects: ["dsa", "dbms", "fs", "cloud"],
    askedTopics: ["DDA", "DBMS", "NoSQL", "Full Stack", "Cloud"],
    feedbackType: "experience",
  },
  {
    id: "zentrades-ai",
    name: "ZenTrades.AI",
    description:
      "AI-powered trades platform. Asked in: OOP, System Design, Full Stack, DBMS.",
    askedInSubjects: ["sd", "fs", "dbms"],
    askedTopics: ["OOPS", "System Design", "Full Stack", "DBMS"],
    feedbackType: "experience",
  },
  {
    id: "epam-systems",
    name: "EPAM Systems",
    description:
      "Software engineering and digital platform engineering. Asked in: DDA, OOP, System Design, Full Stack, Cloud.",
    askedInSubjects: ["dsa", "sd", "fs", "cloud"],
    askedTopics: ["DDA", "OOPS", "System Design", "Full Stack", "Cloud"],
    feedbackType: "experience",
  },
  {
    id: "san-disk-india",
    name: "SanDisk India",
    description:
      "Flash memory and storage products. Asked in: DDA, DBMS, NoSQL, Full Stack, Cloud, AI/ML.",
    askedInSubjects: ["dsa", "dbms", "fs", "cloud", "ai"],
    askedTopics: [
      "DDA",
      "DBMS",
      "NoSQL",
      "Full Stack",
      "Cloud",
      "AI/ML",
    ],
    feedbackType: "experience",
  },
  {
    id: "schlumberger-slb",
    name: "Schlumberger (SLB)",
    description:
      "Oilfield services and technology. Asked in: DDA, DBMS, NoSQL, Full Stack, OS & CN, Cloud, AI/ML.",
    askedInSubjects: ["dsa", "dbms", "fs", "oscn", "cloud", "ai"],
    askedTopics: ["DDA", "DBMS", "NoSQL", "Full Stack", "OS", "CN", "Cloud", "AI/ML"],
    feedbackType: "experience",
  },
  {
    id: "go-comet",
    name: "Go Comet",
    description:
      "Logistics and freight tech. Asked in: DDA, DBMS, NoSQL, Full Stack, Cloud.",
    askedInSubjects: ["dsa", "dbms", "fs", "cloud"],
    askedTopics: ["DDA", "DBMS", "NoSQL", "Full Stack", "Cloud"],
    feedbackType: "experience",
  },
  {
    id: "joveo-technologies",
    name: "Joveo Technologies",
    description:
      "Programmatic job advertising. Asked in: DDA, DBMS, NoSQL, Full Stack, AI/ML.",
    askedInSubjects: ["dsa", "dbms", "fs", "ai"],
    askedTopics: ["DDA", "DBMS", "NoSQL", "Full Stack", "AI/ML"],
    feedbackType: "experience",
  },
  {
    id: "uselayout-editor",
    name: "Wizni Software (ARIVE)",
    description:
      "EdTech and assessment platform. Asked in: DDA, OOP, DBMS, Full Stack, OS & CN, Cloud, AI/ML.",
    askedInSubjects: ["dsa", "sd", "dbms", "fs", "oscn", "cloud", "ai"],
    askedTopics: [
      "DDA",
      "OOPS",
      "DBMS",
      "Full Stack",
      "OS",
      "CN",
      "Cloud",
      "AI/ML",
    ],
    feedbackType: "experience",
  },
  {
    id: "zscaler",
    name: "Zscaler",
    description:
      "Cloud security company. Asked in: DDA, OOP, System Design, OS & CN.",
    askedInSubjects: ["dsa", "sd", "oscn"],
    askedTopics: ["DDA", "OOPS", "System Design", "OS", "CN"],
    feedbackType: "experience",
  },
  {
    id: "ultra-violet-cyber",
    name: "UltraViolet Cyber",
    description:
      "Cyber security services. Asked in: Full Stack, Cloud, OS & CN.",
    askedInSubjects: ["fs", "cloud", "oscn"],
    askedTopics: ["Full Stack", "Cloud", "OS", "CN"],
    feedbackType: "experience",
  },
  {
    id: "f5-networks",
    name: "F5 Networks",
    description:
      "Application delivery and security. Asked in: Full Stack, Cloud, OS & CN.",
    askedInSubjects: ["fs", "cloud", "oscn"],
    askedTopics: ["Full Stack", "Cloud", "OS", "CN"],
    feedbackType: "experience",
  },
  {
    id: "cywarden",
    name: "Cywarden",
    description:
      "Cybersecurity platform. Asked in: DBMS, Full Stack, OS & CN.",
    askedInSubjects: ["dbms", "fs", "oscn"],
    askedTopics: ["DBMS", "Full Stack", "OS", "CN"],
    feedbackType: "experience",
  },
  {
    id: "ubiquiti",
    name: "Ubiquiti",
    description:
      "Networking technology. Asked in: OS & CN.",
    askedInSubjects: ["oscn"],
    askedTopics: ["OS", "CN"],
    feedbackType: "experience",
  },
];

export const companyById: Record<string, Company> = companies.reduce(
  (acc, c) => ({ ...acc, [c.id]: c }),
  {} as Record<string, Company>
);

// Get companies associated with a subject
export function getCompaniesForSubject(subjectId: string): Company[] {
  return companies.filter((c) => c.askedInSubjects.includes(subjectId));
}

// Get companies associated with a topic
export function getCompaniesForTopic(topicName: string): Company[] {
  return companies.filter((c) =>
    c.askedTopics.some((t) =>
      t.toLowerCase().includes(topicName.toLowerCase())
    )
  );
}

// Get companies with feedback/struggles
export function getCompaniesWithFeedback(): Company[] {
  return companies.filter((c) => c.feedbackType !== "experience");
}
