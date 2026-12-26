const copy = {
  about: "About",
  experience: "Experience",
  research: "Research",
  projects: "Projects",
  blog: "Blog",
  resume: "RESUME",
  hero_title: "Ansh Kumar Tripathi",
  hero_subtitle: "Software Engineer",
  hero_desc:
    "I like stealing ideas from one field and using them in another: AI that learns by trial and error to clean up satellite radar images, cameras that spot safety risks in factories, and web apps around the models.",
  hero_interest: "Interest",
  email_address: "anshtrips07@gmail.com",
  email_copied: "Email copied",
  experience_title: "0. Experience",
  experience_subtitle: "Internships and industry training",
  exp_nfsu_role: "Digital Forensic Intern",
  exp_nfsu_company:
    "National Forensic Sciences University (NFSU), Gandhinagar - Information Security Education & Awareness (ISEA) Phase III",
  exp_nfsu_period: "Jul 2026 – Sep 2026",
  exp_nfsu_highlight_1:
    "Completed an 8-week internship building a universal log analysis platform. It brings together logs (the activity records that computers and apps keep) from multiple sources, so they can be searched, charted, and checked for unusual or suspicious activity.",
  exp_sac_role: "Research Intern",
  exp_sac_company:
    "Space Applications Centre, Indian Space Research Organisation (SAC-ISRO)",
  exp_sac_period: "Jan 2026 – Apr 2026",
  exp_sac_highlight_1:
    "Worked on restoring SAR (synthetic-aperture radar) images and measuring their quality. SAR satellites use radar instead of light, so they can see the ground at night and through clouds.",
  exp_sac_highlight_2:
    "Developed a novel AI agent that learns by trial and error (reinforcement learning, using a training method called PPO) to remove grainy noise from SAR images — a first in this domain.",
  exp_sac_highlight_3:
    "Combined classical image filters with machine learning to remove noise from images.",
  exp_intel_role: "Skill Based Training (Intel AI for Manufacturing)",
  exp_intel_company: "Intel Corporation",
  exp_intel_period: "Feb 2025 – Jul 2025",
  exp_intel_highlight_1:
    "Developed a two-part AI accident prevention system for modular factories: cameras that check in real time whether workers are wearing helmets, and a 3D simulation of automated safety responses, built in the Unity 6 game engine.",
  research_subtitle: "Papers and conference talks",
  paper_title:
    "Learning to Sequence Safe Despeckling Operators for NISAR Single-Look Imagery without Ground Truth",
  paper_venue: "InGARSS 2026 - The Park, Hyderabad",
  paper_period: "1–4 Dec 2026",
  paper_highlight_1:
    "Presented my first research paper at InGARSS, the IEEE India Geoscience and Remote Sensing Symposium, a conference on studying the Earth from satellites and aircraft. The paper is awaiting publication.",
  paper_highlight_2:
    "In plain words: satellite radar images come out covered in grainy noise called speckle. We trained an AI agent to choose which clean-up steps to apply, and in what order, so the noise goes down while important details stay.",
  paper_highlight_3:
    "It learns without needing clean example images to copy from. The images come from NISAR, an Earth-observing radar satellite built by NASA and ISRO.",
  paper_highlight_4:
    "Co-authors: Bhaskar Dubey (Space Applications Centre, ISRO) and Chirag S Thaker (L.D. College of Engineering).",
  paper_link: "LinkedIn post",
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

export const heroInterests = [
  "Computer vision",
  "Reinforcement learning",
  "Next.js",
  "Python",
  "Linux",
];

export function t(key) {
  return copy[key] || key;
}

export default copy;
