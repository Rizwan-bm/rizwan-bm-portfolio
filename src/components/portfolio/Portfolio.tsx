import { Award, Bot, Brain, ChevronLeft, ChevronRight, Compass, Dices, ExternalLink, Trophy } from "lucide-react";
import { Section } from "./Section";
import {
  carouselArrowClass,
  carouselDotActiveClass,
  carouselDotClass,
  carouselTrackClass,
  useCarouselTrack,
} from "@/hooks/use-carousel-track";
import webDesignCert from "@/assets/web-design-certificate.jpg.asset.json";
import frontEndWebDevCert from "@/assets/front-end-web-development-certificate.png.asset.json";
import dataScienceCert from "@/assets/data-science-certificate.png.asset.json";
import aiForBeginnersCert from "@/assets/ai-for-beginners.png.asset.json";
import professionalNetworkingCert from "@/assets/professional-networking-for-career-growth.png.asset.json";
import cybersecurityAwarenessCert from "@/assets/introduction-to-cybersecurity-awareness.png.asset.json";
import introModernAICert from "@/assets/introduction-to-modern-ai.jpg.asset.json";
import thinkbotPreview from "@/assets/thinkbot-preview.png.asset.json";
import tooloraPreview from "@/assets/toolora-preview.png.asset.json";
import diceGamePreview from "@/assets/dice-game-preview.png.asset.json";
import simonGamePreview from "@/assets/simon-game-preview.png.asset.json";
import cricketArenaPreview from "@/assets/cricket-arena-preview.png.asset.json";

const certificates = [
  {
    name: "Web Design for Beginners",
    org: "University of Moratuwa",
    year: "Completed",
    image: webDesignCert.url,
    verifyUrl: "https://open.uom.lk/verify?code=kWVZO3CzX8",
  },
  {
    name: "Front-End Web Development",
    org: "University of Moratuwa",
    year: "Completed",
    image: frontEndWebDevCert.url,
    verifyUrl: "https://open.uom.lk/verify?code=jBnT7wjyv2",
  },
  { name: "Data Science & Analytics", org: "HP LIFE", year: "Completed", image: dataScienceCert.url, verifyUrl: "https://www.life-global.org/certificate/aab93036-7a35-45a9-ac6c-a7491a8fb798" },
  { name: "AI for Beginners", org: "HP LIFE", year: "Completed", image: aiForBeginnersCert.url, verifyUrl: "https://www.life-global.org/certificate/71b1f4b1-71ea-4306-b6ba-eba31193be19" },
  { name: "Professional Networking for Career Growth", org: "HP LIFE", year: "Completed", image: professionalNetworkingCert.url, verifyUrl: "https://www.life-global.org/certificate/8f8f986a-1cbd-4975-bbfc-19214fabe0c3" },
  { name: "Introduction to Cybersecurity Awareness", org: "HP LIFE", year: "Completed", image: cybersecurityAwarenessCert.url, verifyUrl: "https://www.life-global.org/certificate/2841f7a2-81ca-40ef-93d9-334d008a51e1" },
  { name: "Introduction to Modern AI", org: "Cisco Networking Academy", year: "Completed", image: introModernAICert.url, verifyUrl: "https://www.netacad.com/recognitions/verify/84b2c5c7-bf09-48f1-a54a-54912061170f" },
  { name: "Professional Certificate of AI and Robotics", org: "Professional Certification", year: "Completed" },
  { name: "Artificial Intelligence & Robotics", org: "Mars Tech", year: "In Progress" },
  { name: "Artificial Intelligence & Cyber Security", org: "Mars Tech", year: "In Progress" },
];

const projects = [
  {
    name: "ThinkBot",
    category: "AI Assistant",
    icon: Bot,
    image: thinkbotPreview.url,
    description: "An intelligent assistant designed to deliver a focused, approachable conversational experience.",
    tags: ['Web App', 'Artificial Intelligence', 'Responsive UI'],
    url: "https://rizwan-bm.github.io/ThinkBot/",
  },
  {
    name: "Toolora",
    category: "AI Tool Directory",
    icon: Compass,
    image: tooloraPreview.url,
    description: "A friendly directory that matches whatever you're making with the right AI tool, from writing and design to coding and research.",
    tags: ['Web App', 'AI Tools', 'Responsive UI'],
    url: "https://rizwan-bm.github.io/Toolora/",
  },
  {
    name: "The  Dice Game",
    category: "Browser Game",
    icon: Dices,
    image: diceGamePreview.url,
    description: "A two-player dice game where players take turns rolling, scores are tracked on screen, and the first to reach 50 points wins.",
    tags: ['Web App', 'Game', 'Responsive UI'],
    url: "https://rizwan-bm.github.io/The-Dice-Game/",
  },
  {
    name: "Simon Game",
    category: "Memory Game",
    icon: Brain,
    image: simonGamePreview.url,
    description: "A memory game that plays a growing sequence of colors and asks you to repeat it back, adding one more step at every level.",
    tags: ['Web App', 'Game', 'Responsive UI'],
    url: "https://rizwan-bm.github.io/Simon-Game/",
  },
  {
    name: "Cricket Arena",
    category: "Sports Web App",
    icon: Trophy,
    image: cricketArenaPreview.url,
    description: "A cricket hub with live-style scorecards, upcoming fixtures, and a player auction arena where you build a franchise squad.",
    tags: ['Web App', 'Sports', 'Responsive UI'],
    url: "https://rizwan-bm.github.io/Cricketarena/",
  },
];

export function Portfolio() {
  const certificatesSlider = useCarouselTrack();
  const projectsSlider = useCarouselTrack();

  return (
    <Section
      id="portfolio"
      eyebrow=""
      title="My Projects"
      description="A selection of digital products I have designed and built."
      className="pt-8 md:pt-10"
    >
      <div aria-hidden className="section-rule mx-auto mb-6 max-w-4xl" />
      <p className="mb-4 text-center text-xs text-muted-foreground">Swipe or use the arrows to browse</p>
      <div className="relative">
        <div
          ref={projectsSlider.trackRef}
          role="region"
          aria-label="Projects slider"
          tabIndex={0}
          onKeyDown={projectsSlider.onKeyDown}
          className={`${carouselTrackClass} lg:auto-cols-[calc((100%_-_3rem)/4)]`}
        >
          {projects.map((project) => (
            <article
              key={project.name}
              className="portfolio-card relative flex min-w-0 snap-start flex-col overflow-hidden p-4"
            >
              <div className="relative flex min-h-0 flex-1 flex-col">
                <div className="portfolio-thumb">
                  <img
                    src={project.image}
                    alt={`${project.name} preview`}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                    draggable={false}
                    onLoad={projectsSlider.updateArrows}
                  />
                </div>
                <div className="mt-2 flex items-center gap-1.5">
                  <span className="grid size-5 place-items-center rounded bg-primary/15 text-primary ring-1 ring-primary/40">
                    <project.icon className="size-3" />
                  </span>
                  <p className="font-mono text-[10px] tracking-widest text-accent uppercase">{project.category}</p>
                </div>
                <h3 className="mt-1 font-display text-base font-bold">{project.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-desc-text">{project.description}</p>
                <div className="mt-2 mb-3 flex flex-wrap gap-1.5" aria-label="Project technologies">
                  {project.tags.map((technology) => (
                    <span key={technology} className="portfolio-tag font-mono text-[9px]">
                      {technology}
                    </span>
                  ))}
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex min-h-9 w-fit items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[11px] font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 active:bg-press-sink active:text-press-sink-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  View live project <ExternalLink className="size-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => projectsSlider.slide(-1)}
            disabled={!projectsSlider.canScroll[0]}
            aria-label="Previous projects"
            className={carouselArrowClass}
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex items-center gap-1.5" aria-hidden>
            {projects.map((p, i) => (
              <button
                key={p.name}
                type="button"
                tabIndex={-1}
                onClick={() => projectsSlider.goTo(i)}
                className={i === projectsSlider.active ? carouselDotActiveClass : carouselDotClass}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => projectsSlider.slide(1)}
            disabled={!projectsSlider.canScroll[1]}
            aria-label="Next projects"
            className={carouselArrowClass}
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>


      <h3 id="certificates" className="mt-16 mb-2 text-center font-display text-2xl font-bold">Certificates</h3>
      <p className="mb-4 text-center text-xs text-muted-foreground">Swipe or use the arrows to browse</p>
      <div className="relative">
        <div aria-hidden className="section-rule mb-4" />
        <div
          ref={certificatesSlider.trackRef}
          role="region"
          aria-label="Certificates slider"
          tabIndex={0}
          onKeyDown={certificatesSlider.onKeyDown}
          className={`${carouselTrackClass} lg:auto-cols-[calc((100%_-_3rem)/4)]`}
        >
          {certificates.map((c) => (
            <article
              key={c.name}
              className="portfolio-card flex min-w-0 snap-start flex-col rounded-xl p-4"
            >
              {c.image ? (
                <div className="portfolio-thumb">
                  <img
                    src={c.image}
                    alt={`${c.name} certificate`}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                    draggable={false}
                    onLoad={certificatesSlider.updateArrows}
                  />
                </div>
              ) : (
                <Award className="size-5 text-primary" />
              )}
              <h4 className="mt-3 font-display text-sm font-semibold leading-snug">{c.name}</h4>
              <p className="mt-1 text-xs text-muted-foreground">{c.org}</p>
              <p className="mt-2 font-mono text-[10px] tracking-wide text-accent uppercase">{c.year}</p>
              {c.verifyUrl ? (
                <a
                  href={c.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline active:text-foreground"
                >
                  Verify certificate <ExternalLink className="size-3.5" />
                </a>
              ) : (
                <span className="mt-3 text-xs text-muted-foreground/70">
                  Certificate link available on request
                </span>
              )}
            </article>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => certificatesSlider.slide(-1)}
            disabled={!certificatesSlider.canScroll[0]}
            aria-label="Previous certificates"
            className={carouselArrowClass}
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex items-center gap-1.5" aria-hidden>
            {certificates.map((c, i) => (
              <button key={c.name} type="button" tabIndex={-1} onClick={() => certificatesSlider.goTo(i)} className={i === certificatesSlider.active ? carouselDotActiveClass : carouselDotClass} />
            ))}
          </div>
          <button
            type="button"
            onClick={() => certificatesSlider.slide(1)}
            disabled={!certificatesSlider.canScroll[1]}
            aria-label="Next certificates"
            className={carouselArrowClass}
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </Section>
  );
}
