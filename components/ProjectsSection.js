import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { t } from "@/lib/copy";

export default function ProjectsSection({ projects }) {
  return (
    <section
      id="projects"
      className="w-full"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: "4rem",
        paddingBottom: "4rem",
        paddingLeft: "1rem",
        paddingRight: "1rem",
        backgroundColor: "#ffffff",
        backgroundImage: 'url("/bg-image/6.jpg")',
        backgroundSize: "min(100%, 480px) auto",
        backgroundPosition: "left center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "54rem",
          marginLeft: "auto",
          marginRight: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "2.5rem",
          paddingLeft: "1rem",
          paddingRight: "1rem",
        }}
      >
        <header className="chapter-header">
          <span className="chapter-header-kicker">Chapter 1</span>
          <h2 className="chapter-header-title">Projects</h2>
          <div className="chapter-header-rule" />
          <p className="chapter-header-sub">
            {t("projects_subtitle")}
            {" · "}
            <Link
              href="https://project-display-murex.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="ink-stamp"
              style={{
                verticalAlign: "middle",
                marginLeft: "0.35rem",
              }}
            >
              {t("view_all")}
            </Link>
          </p>
        </header>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.75rem",
          }}
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.name + index}
              project={project}
              imageUrl={project.imageUrl}
              chapter={index + 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
