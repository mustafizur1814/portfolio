export interface Profile {
  name: string;
  title: string;
  education: string;
  bio: string;
  email: string;
  location: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  responsibilities: string[];
  skills: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  field: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export const profile: Profile = {
  name: "MD. MUSTAFIZUR RAHMAN ",
  title: "Engineer (NOC), Tele Exchange Limited",
  education: "B.Sc. in Electronics & Telecommunication Engineering (ETE), Daffodil International University (DIU)",
  bio: "I'm a Network Operations Center (NOC) engineer at Tele Exchange Limited, focused on reliable voice/data routing, real-time monitoring, incident response, and performance optimization. Passionate about telecom networks, automation, and clean, observable systems.",
  email: "mustafizur1814@gmail.com",
  location: "Dhaka, Bangladesh"
};

export const experience: Experience[] = [
  {
    id: "noc-engineer",
    title: "Engineer (NOC)",
    company: "Tele Exchange Limited",
    period: "2020 - Present",
    description: "Network Operations Center engineer responsible for maintaining telecommunications infrastructure and ensuring optimal network performance.",
    responsibilities: [
      "Proactive network monitoring & incident response",
      "CDR analysis, call quality troubleshooting, routing optimization",
      "Collaboration with operators/partners, SLA reporting",
      "Real-time performance monitoring and KPI analysis",
      "Escalation management and technical documentation"
    ],
    skills: ["SIP", "VoIP", "Linux", "Network Routing", "Grafana", "Prometheus", "Zabbix", "CDR Analysis"]
  }
];

export const projects: Project[] = [
  {
    id: "cdr-dashboard",
    title: "CDR Anomaly Dashboard",
    description: "Real-time monitoring dashboard for detecting call detail record anomalies and network performance issues.",
    technologies: ["React", "TypeScript", "Grafana", "PostgreSQL", "Node.js"],
    githubUrl: "https://github.com/mustafizur-rahman/cdr-dashboard",
    demoUrl: "https://cdr-dashboard-demo.com"
  },
  {
    id: "alerting-automation",
    title: "Alerting Automation System",
    description: "Automated alerting system for network incidents with intelligent escalation and notification management.",
    technologies: ["Python", "Redis", "Webhook APIs", "Slack Integration", "Monitoring Tools"],
    githubUrl: "https://github.com/mustafizur-rahman/alerting-automation"
  },
  {
    id: "route-health-checker",
    title: "Route Health Checker",
    description: "Network route monitoring tool that continuously checks path health and automatically suggests optimizations.",
    technologies: ["Go", "Docker", "Prometheus", "REST APIs", "Network Protocols"],
    githubUrl: "https://github.com/mustafizur-rahman/route-health-checker",
    demoUrl: "https://route-checker-demo.com"
  }
];

export const skills: Skill[] = [
  {
    category: "Telecom & Networking",
    items: ["SIP Protocol", "VoIP Systems", "Network Routing", "CDR Analysis", "Call Quality Management", "SLA Monitoring"]
  },
  {
    category: "Monitoring & Observability",
    items: ["Grafana", "Prometheus", "Zabbix", "Network Monitoring", "Performance Analysis", "Incident Response"]
  },
  {
    category: "Scripting & Automation",
    items: ["Python", "Bash", "Linux Administration", "API Integration", "Process Automation", "Data Analysis"]
  },
  {
    category: "Web Development",
    items: ["React", "TypeScript", "Tailwind CSS", "Node.js", "REST APIs", "Database Management"]
  }
];

export const education: Education[] = [
  {
    id: "bsc-ete",
    degree: "Bachelor of Science",
    institution: "Daffodil International University (DIU)",
    period: "2016 - 2020",
    field: "Electronics & Telecommunication Engineering (ETE)"
  }
];

export const socialLinks: SocialLink[] = [
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/md-mustafizur-rahman",
    icon: "linkedin"
  },
  {
    name: "GitHub",
    url: "https://github.com/mustafizur-rahman",
    icon: "github"
  },
  {
    name: "Email",
    url: "mailto:mustafizur.rahman@example.com",
    icon: "email"
  }
];