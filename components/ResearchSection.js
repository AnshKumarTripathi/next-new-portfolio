import ExperienceCard from "@/components/ExperienceCard";
import { t } from "@/lib/copy";

export default function ResearchSection() {
  const paper = {
    role: t("paper_title"),
    company: t("paper_venue"),
    period: t("paper_period"),
    highlights: [
      t("paper_highlight_1"),
      t("paper_highlight_2"),
      t("paper_highlight_3"),
      t("paper_highlight_4"),
    ],
    link: {
      label: t("paper_link"),
      href: "https://www.linkedin.com/posts/ansh-kumar-tripathi-64841a2b5_ingarss2026-research-sar-ugcPost-7535545397339975680-KyrE/",
    },
  };

  return (
    <section
      id="research"
      className="w-full"
      style={{ padding: "4rem 1rem", backgroundColor: "#ffffff" }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "54rem",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "3rem",
          padding: "0 1rem",
        }}
      >
        <header className="chapter-header">
          <span className="chapter-header-kicker">Interlude</span>
          <h2 className="chapter-header-title">{t("research")}</h2>
          <div className="chapter-header-rule" />
          <p className="chapter-header-sub">{t("research_subtitle")}</p>
        </header>

        <ExperienceCard experience={paper} label="RESEARCH" />
      </div>
    </section>
  );
}
