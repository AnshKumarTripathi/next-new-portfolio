import ExperienceCard from "@/components/ExperienceCard";
import { t } from "@/lib/copy";

export default function ExperienceSection() {
  const experiences = [
    {
      role: t("exp_nfsu_role"),
      company: t("exp_nfsu_company"),
      period: t("exp_nfsu_period"),
      highlights: [t("exp_nfsu_highlight_1")],
    },
    {
      role: t("exp_sac_role"),
      company: t("exp_sac_company"),
      period: t("exp_sac_period"),
      highlights: [
        t("exp_sac_highlight_1"),
        t("exp_sac_highlight_2"),
        t("exp_sac_highlight_3"),
      ],
    },
    {
      role: t("exp_intel_role"),
      company: t("exp_intel_company"),
      period: t("exp_intel_period"),
      highlights: [t("exp_intel_highlight_1")],
    },
  ];

  return (
    <section
      id="experience"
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
        backgroundImage: 'url("/bg-image/4.jpg")',
        backgroundSize: "min(100%, 640px) auto",
        backgroundPosition: "right top",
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
          gap: "3rem",
          paddingLeft: "1rem",
          paddingRight: "1rem",
        }}
      >
        <header className="chapter-header">
          <span className="chapter-header-kicker">Prologue</span>
          <h2 className="chapter-header-title">Experience</h2>
          <div className="chapter-header-rule" />
          <p className="chapter-header-sub">{t("experience_subtitle")}</p>
        </header>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
          }}
        >
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={index}
              experience={experience}
              chapter={index + 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
