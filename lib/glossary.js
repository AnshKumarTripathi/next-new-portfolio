// Plain-language meanings shown when a visitor hovers over, focuses or taps a term.
const glossary = {
  SAR: "Synthetic-aperture radar. A way of taking pictures with radar instead of light, so it works at night and through clouds.",
  PPO: "Proximal Policy Optimization. A popular method for training an AI by trial and error, in small, steady steps.",
  "reinforcement learning":
    "Teaching an AI by trial and error: it gets a reward for good choices and learns to repeat them.",
  "machine learning":
    "Software that learns patterns from examples instead of following fixed rules.",
  "computer vision": "Teaching computers to understand photos and video.",
  "AI agent": "An AI that makes a series of decisions on its own to reach a goal.",
  speckle: "The grainy noise that naturally appears in radar images.",
  Despeckling: "Removing the grainy noise (speckle) from radar images.",
  NISAR: "A radar satellite built by NASA and ISRO to track changes on the Earth's surface.",
  "Single-Look":
    "A radar image kept at full detail, without averaging to smooth it. It is sharper but much grainier.",
  "Ground Truth":
    "A known correct answer to compare with. Here, a perfectly clean version of the image.",
  Operators: "Here, the individual image clean-up steps the AI can choose from.",
  InGARSS: "The IEEE India Geoscience and Remote Sensing Symposium, a yearly research conference.",
  IEEE: "The world's largest professional organisation for engineers.",
  "Remote Sensing": "Studying the Earth from a distance, using satellites or aircraft.",
  ISRO: "Indian Space Research Organisation, India's space agency.",
  "Digital Forensic": "Finding and examining evidence on computers, phones and networks.",
  ISEA: "A Government of India programme that builds cyber security skills and awareness.",
  "log analysis":
    "Reading the activity records that computers and apps keep, to find out what happened.",
  "image filters": "Set mathematical steps that change an image, for example to smooth or sharpen it.",
  "modular factories": "Factories made of separate units that can be rearranged.",
  "Unity 6": "Software used to build 3D games and simulations.",
  Unity: "Software used to build 3D games and simulations.",
  "game engine": "Software that provides the building blocks for games and 3D simulations.",
  "open-source": "The code is public, so anyone can read, use or improve it.",
  "server-side storage": "Keeping your files on the company's computers instead of only on yours.",
  "full-stack": "Covers both the part users see and the behind-the-scenes part.",
  "anomaly detection": "Automatically spotting things that look unusual.",
  "Fourier analysis": "Breaking a signal into its repeating rhythms.",
  "Welch PSD": "A way to measure how strong each repeating rhythm in the data is.",
  STFT: "Short-time Fourier transform. It shows how rhythms in the data change over time.",
  CUSUM: "Cumulative sum. A method that notices when small changes add up to a real shift.",
  "peer clustering": "Grouping similar things together, so the odd one out is easy to see.",
  "incident correlation": "Linking related events to see that they belong to one problem.",
  LLM: "Large language model. The kind of AI behind chatbots.",
  "embedded systems": "Small computers built into everyday devices.",
  "Next.js": "A toolkit for building fast websites.",
  React: "A toolkit for building the interactive parts of websites.",
  "React Native": "A toolkit for building phone apps.",
  Expo: "Tools that make it easier to build and test phone apps.",
  Python: "A popular programming language, widely used for AI.",
  Linux: "A free operating system, like Windows or macOS, that runs most of the internet's servers.",
  TypeScript: "JavaScript with extra checks that catch mistakes early.",
  "Track Player": "A ready-made component for playing music in an app.",
  SQLite: "A small database that lives inside an app.",
  Zustand: "A small tool that helps an app remember its current state.",
  "Tailwind CSS": "A toolkit for styling websites.",
  DaisyUI: "Ready-made buttons, menus and other parts for websites.",
  MongoDB: "A database for storing an app's information.",
  NextAuth: "A tool that handles signing in to a website.",
  "Google Gemini": "Google's AI model.",
  Vercel: "A service that puts websites online.",
  Streamlit: "A tool for turning Python code into a simple web app.",
  "AI/ML": "Artificial intelligence and machine learning.",
  Pathfinding: "Working out the best route from one place to another.",
};

const byLowerCase = new Map(
  Object.entries(glossary).map(([term, meaning]) => [term.toLowerCase(), meaning])
);

// Longest terms first, so "React Native" wins over "React".
const pattern = Object.keys(glossary)
  .sort((a, b) => b.length - a.length)
  .map((term) => term.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&"))
  .join("|");

// The capture group keeps the matched terms in the result of split().
export const termSplitter = new RegExp(`(?<!\\w)(${pattern})(?!\\w)`, "i");

export function getMeaning(term) {
  return byLowerCase.get(term.toLowerCase());
}
