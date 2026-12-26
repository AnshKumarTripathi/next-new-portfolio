const PROJECTS_API =
  "https://project-display-murex.vercel.app/api/projects/latest?limit=3";

const fallbackProjects = [
  {
    name: "Doc Suite",
    description:
      "AI document automation hub with 20 PDF tools in one searchable platform — privacy-first, real-time processing with no server storage",
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "DaisyUI",
      "NextAuth",
      "MongoDB",
      "Google Gemini",
      "PDF Processing",
    ],
    demo: "https://productivty-tool.vercel.app/",
    imageUrl: "/Images/docusuite.png",
  },
  {
    name: "DocuSplit",
    description:
      "Automated PDF document splitting and personalization tool",
    stack: ["Python", "Streamlit", "PDF Processing", "File Automation"],
    demo: "https://doc2pdfsplitter.streamlit.app/",
    youtube: "https://youtu.be/lKcZ3MCwqUc",
    imageUrl: "/Images/docu-split.png",
  },
  {
    name: "Intel Global Impact Fest Project",
    description:
      "AI-powered camera vision system for real-time hazard detection in manufacturing",
    stack: [
      "3D Modelling",
      "AI/ML",
      "Pathfinding",
      "Training ML Models",
      "Safety Gear Detection",
      "Computer Vision",
      "Unity",
      "Python",
    ],
    github:
      "https://github.com/AnshKumarTripathi/Unity-internship-intel-project",
    youtube: "https://youtu.be/1Ib96i8-1AY",
    imageUrl: "/Images/intel-global-impact.png",
  },
];

function mapProject(project) {
  return {
    name: project.title,
    description: project.description,
    stack: project.stack ?? [],
    demo: project.links?.live,
    github: project.links?.code,
    youtube: project.links?.video,
    imageUrl: project.thumbnail,
  };
}

export async function fetchLatestProjects() {
  try {
    const res = await fetch(PROJECTS_API, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) return fallbackProjects;

    const data = await res.json();
    const projects = data.projects ?? [];

    if (projects.length === 0) return fallbackProjects;

    return projects.map(mapProject);
  } catch (error) {
    console.error("Error fetching projects:", error);
    return fallbackProjects;
  }
}
