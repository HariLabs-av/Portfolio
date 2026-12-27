window.PORTFOLIO_DATA = {
  skills: [
    {
      title: "Systems & OS",
      category: "01",
      items: ["OS concepts", "Low-level programming", "Linux internals", "Linux hardening", "Networking", "Fedora", "Arch", "NixOS", "openSUSE"]
    },
    {
      title: "Infrastructure",
      category: "02",
      items: ["NixOS", "Docker", "Kubernetes tools", "Azure", "Tailscale", "AdGuard Home", "Git & GitHub", "Render"]
    },
    {
      title: "Languages & tools",
      category: "03",
      items: ["C fundamentals", "Python", "PHP", "MySQL", "VS Code", "JetBrains IDEs", "Android tools"]
    },
    {
      title: "ML & data",
      category: "04",
      items: ["XGBoost", "NetworkX", "RAG"]
    }
  ],
  projects: [
    {
      title: "Custom OS kernel",
      repositoryName: null,
      language: "In progress",
      category: "systems",
      description: "An independent learning project exploring operating system internals, memory management, and low-level systems programming.",
      tags: ["Operating systems", "Low-level", "In progress"],
      status: "No public repository listed"
    },
    {
      title: "NixOS configuration",
      repositoryName: "nixos-config",
      language: "Nix",
      category: "systems",
      description: "Personal NixOS configuration and command handbook covering system setup, rebuilds, security, networking, troubleshooting, and recovery.",
      tags: ["NixOS", "Linux", "Reproducible setup"]
    },
    {
      title: "SentinelAPI",
      repositoryName: "SentinetalAPI",
      language: "HTML",
      category: "security",
      description: "API security testing platform for endpoint discovery, authorization checks, sensitive data exposure, rate limits, and evidence-based findings.",
      tags: ["API security", "OpenAPI", "Testing"]
    },
    {
      title: "Spring Boot API test targets",
      repositoryName: "Demo_Spring-Boot_APIs",
      language: "Not listed",
      category: "security",
      description: "Controlled vulnerable and secure REST API targets for exercising SentinelAPI's authorization, BOLA/IDOR, authentication, data exposure, and rate-limit checks.",
      tags: ["Spring Boot", "REST APIs", "Security testing"]
    },
    {
      title: "MySQL on Render",
      repositoryName: "mysql",
      language: "Not listed",
      category: "infrastructure",
      description: "A Render template for running MySQL 8.0 or 5.7 with Docker and persistent storage on a private network.",
      tags: ["MySQL", "Docker", "Render"]
    },
    {
      title: "RailCast",
      repositoryName: "railcast",
      language: "Python",
      category: "ml",
      description: "FastAPI prototype for network-aware ETA and delay forecasting. Its Jaipur-centered station data is simulated; it does not connect to railway APIs.",
      tags: ["FastAPI", "ETA forecasting", "Prototype"]
    },
    {
      title: "Weather.io",
      repositoryName: "Weather.io",
      language: "PHP",
      category: "web",
      description: "Weather application using Open-Meteo, with PHP authentication and a MySQL-backed account flow; the repository includes a Render deployment setup.",
      tags: ["PHP", "MySQL", "Open-Meteo"]
    },
    {
      title: "UrbanByte",
      repositoryName: "UrbanByte",
      language: "HTML",
      category: "web",
      description: "Society-management website in development, with a local frontend and Python backend described in its repository instructions.",
      tags: ["Web application", "In development"]
    },
    {
      title: "Personal_piped",
      repositoryName: "Personal_piped",
      language: "Not listed",
      category: "web",
      description: "Repository described as an alternative, privacy-friendly YouTube frontend.",
      tags: ["Privacy", "Web"]
    },
    {
      title: "NeetCode submissions",
      repositoryName: "neetcode-submissions",
      language: "C++",
      category: "other",
      description: "Automatically synced collection of coding-problem submissions, organized by topic and problem.",
      tags: ["C++", "Algorithms", "Practice"]
    },
    {
      title: "Semester internship assignments",
      repositoryName: "II_Sem_Inhouse_internship_daily_assignments",
      language: "HTML",
      category: "web",
      description: "Semester internship assignment submissions organized by student and day.",
      tags: ["HTML", "Coursework"]
    }
  ],
  experience: [
    {
      role: "AI & ML Intern",
      organization: "Avgova Solutions · in collaboration with Google Cloud",
      date: "Late Aug 2026",
      detail: "Selected for an Artificial Intelligence and Machine Learning internship."
    },
    {
      role: "Software Development Intern",
      organization: "Scrum Digital",
      date: "Jun 27 – Jul 13, 2026",
      detail: "Worked on backend web development using PHP and MySQL."
    },
    {
      role: "Smart India Hackathon 2026",
      organization: "Decode SIH & SIH Prelims",
      date: "Sep 2026",
      detail: "Participated in Decode SIH 2026 and registered for SIH Prelims 2026 with RailCast."
    },
    {
      role: "IEEE Student Member",
      organization: "IEEE",
      date: "Oct 2026 – Present",
      detail: "Student member."
    }
  ],
  education: [
    {
      degree: "BTech, Computer Science & Engineering",
      institution: "Swami Keshvanand Institute of Technology, Management & Gramothan (SKIT MNG)",
      detail: "2nd year · 3rd semester",
      result: "First-year CGPA 9.34"
    },
    {
      degree: "Class 12 · Physics, Chemistry & Mathematics",
      institution: "",
      detail: "",
      result: "89%"
    },
    {
      degree: "Class 10",
      institution: "",
      detail: "",
      result: "92%"
    }
  ],
  setup: "Daily Linux use with Cinnamon and a security-conscious setup: LUKS full-disk encryption, ext4, TPM 2.0, Secure Boot, and SELinux enforcing. A self-hosted Azure VM runs Tailscale and AdGuard Home."
};
