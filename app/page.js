import { Suspense } from "react";
import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import MakerVideo from "@/components/MakerVideo";
import ExperienceSection from "@/components/ExperienceSection";
import ResearchSection from "@/components/ResearchSection";
import ProjectsSection from "@/components/ProjectsSection";
import BlogSectionClient from "@/components/BlogSectionClient";
import { fetchPopularBlogs } from "@/lib/blog";
import { fetchLatestProjects } from "@/lib/projects";

const Footer = dynamic(() => import("@/components/Footer"));

async function ProjectsSectionServer() {
  const projects = await fetchLatestProjects();
  return <ProjectsSection projects={projects} />;
}

async function BlogSection() {
  const featuredBlogs = await fetchPopularBlogs();
  return <BlogSectionClient featuredBlogs={featuredBlogs} />;
}

function SectionFallback({ id }) {
  return (
    <section
      id={id}
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: "4rem",
        paddingBottom: "4rem",
        paddingLeft: "1rem",
        paddingRight: "1rem",
      }}
      className="w-full"
    >
      <div
        style={{
          color: "var(--muted-foreground)",
          fontSize: "0.875rem",
        }}
      >
        Loading...
      </div>
    </section>
  );
}

export default async function Home() {
  return (
    <>
      {/* Hero Section - Full Viewport Height */}
      <section
        style={{
          minHeight: "calc(100vh - 3.5rem)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: "2rem",
          paddingBottom: "2rem",
        }}
      >
        <Hero />
      </section>

      {/* Experience Section */}
      <ExperienceSection />

      {/* Research Section */}
      <ResearchSection />

      {/* Featured Projects Section */}
      <Suspense fallback={<SectionFallback id="projects" />}>
        <ProjectsSectionServer />
      </Suspense>

      {/* Featured Blog Section */}
      <Suspense fallback={<SectionFallback id="blog" />}>
        <BlogSection />
      </Suspense>

      {/* Maker Video Section - Full Viewport Height */}
      <section
        id="maker-video"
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
          backgroundImage: 'url("/bg-image/3.jpg")',
          backgroundSize: "min(100%, 520px) auto",
          backgroundPosition: "left top",
          backgroundRepeat: "no-repeat",
        }}
      >
        <MakerVideo />
      </section>

      {/* Contact / Footer */}
      <section
        id="contact"
        className="contact-section"
        style={{
          width: "100%",
          paddingTop: "4rem",
          paddingBottom: "2rem",
          paddingLeft: "1rem",
          paddingRight: "1rem",
          backgroundColor: "#ffffff",
          backgroundImage: 'url("/bg-image/7.jpg")',
          backgroundSize: "min(100%, 720px) auto",
          backgroundPosition: "right bottom",
          backgroundRepeat: "no-repeat",
        }}
      >
        <Footer />
      </section>
    </>
  );
}
