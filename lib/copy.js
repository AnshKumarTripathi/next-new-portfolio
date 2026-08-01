const copy = {
  about: "About",
  experience: "Experience",
  projects: "Projects",
  blog: "Blog",
  resume: "RESUME",
  hero_title: "Ansh Kumar Tripathi",
  hero_subtitle: "Software Engineer",
  hero_desc:
    "Software Engineer focused on applied computer vision and learning-based image restoration from SAR denoising at SAC-ISRO to ML-driven industrial safety systems and the Python tooling that supports them.",
  experience_title: "0. Experience",
  experience_subtitle: "Internships and industry training",
  exp_sac_role: "Research Intern",
  exp_sac_company:
    "Space Applications Centre, Indian Space Research Organisation (SAC-ISRO)",
  exp_sac_period: "Jan 2026 – Apr 2026",
  exp_sac_highlight_1:
    "Worked on image restoration and quality evaluation of SAR images.",
  exp_sac_highlight_2:
    "Researched and applied PPO reinforcement learning to develop a novel RL agent for SAR image denoising — a first in this domain.",
  exp_sac_highlight_3:
    "Combined classical and machine learning methods for image denoising.",
  exp_intel_role: "Skill Based Training (Intel AI for Manufacturing)",
  exp_intel_company: "Intel Corporation",
  exp_intel_period: "Feb 2025 – Jul 2025",
  exp_intel_highlight_1:
    "Developed a dual-approach AI accident prevention system for modular manufacturing with real-time helmet detection and a Unity 6 simulation for automated safety responses.",
  projects_title: "1. Projects",
  projects_subtitle: "A selection of my best work",
  view_all: "View All",
  blog_title: "2. Blog",
  blog_subtitle: "Latest thoughts and insights",
  maker_video_title: "3. Maker Video",
  maker_video_subtitle: "A glimpse into my creative process",
  maker_video_latest_update: "Latest Update",
  maker_video_last_updated: "Last updated 30 Nov 2025",
  maker_video_description:
    "Watch me build and explain my projects, sharing insights into my development process and problem-solving approach.",
  maker_video_click_to_load: "Click to load video",
  loading: "Loading...",
  welcome_message: "Welcome to my portfolio",
  social_email: "EMAIL",
  social_github: "GITHUB",
  social_linkedin: "LINKEDIN",
  video: "Video",
  demo: "Demo",
};

export function t(key) {
  return copy[key] || key;
}

export default copy;
