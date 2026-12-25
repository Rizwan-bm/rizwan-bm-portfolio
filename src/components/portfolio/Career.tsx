import { ArrowRight, Briefcase, CalendarDays, Check, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { carouselArrowClass, carouselDotActiveClass, carouselDotClass, carouselTrackClass, useCarouselTrack } from "@/hooks/use-carousel-track";
import certificateImage from "@/assets/commonwealth-career-certificate.jpg.asset.json";
import hpeCertificateImage from "@/assets/hpe-software-engineering-certificate.jpg.asset.json";
import walmartCertificateImage from "@/assets/walmart-software-engineering-certificate.jpg.asset.json";
import dataScienceCertificateImage from "@/assets/commonwealth-data-science-certificate.jpg.asset.json";
import ventureCertificateImage from "@/assets/h2-ventures-career-certificate.jpg.asset.json";
import cloudCertificateImage from "@/assets/datacom-cloud-career-certificate.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { Section } from "./Section";

const simulationTasks = [
  "Create a Website",
  "Financial Cybersecurity",
  "Stylize your Website",
  "Write a Web Hosting Proposal",
];

const hpeSimulationTasks = [
  "Create a Proposal for a RESTful Web Service",
  "Build a Basic RESTful Web Service",
  "Implement the Ability to Upload Data",
  "Create Unit Tests",
];

const walmartSimulationTasks = [
  "Advanced Data Structures",
  "Software Architecture",
  "Relational Database Design",
  "Data Munging",
];

const dataScienceSimulationTasks = [
  "Data Aggregation and Analysis",
  "Data Anonymisation",
  "Propose Data Analysis Approaches",
  "Designing a Database",
];

const ventureSimulationTasks = [
  "Venture Capital - The Basics",
  "Investment selection processes",
  "Startup Valuation",
  "Startup Growth",
];

const cloudSimulationTasks = [
  "Register an application on the cloud",
  "Create a GitHub Action workflow",
];

export function Career() {
  const careerSlider = useCarouselTrack();

  return (
    <Section
      id="career"
      className="pt-8 md:pt-10"
      eyebrow="Career"
      title="Associate Software Engineer — Career Beginning"
      description="I'm at the start of my software engineering journey, actively developing my technical skills and seeking opportunities to gain practical experience and contribute to real-world software projects."
    >
      <div className="relative mt-8">
      <p className="mb-4 text-center text-xs text-muted-foreground">Swipe or use the arrows to browse</p>
      <div aria-hidden className="section-rule mb-4" />
      <div
        ref={careerSlider.trackRef}
        role="region"
        aria-label="Career certificates slider"
        tabIndex={0}
        onKeyDown={careerSlider.onKeyDown}
        className={`${carouselTrackClass} lg:auto-cols-[calc((100%_-_3rem)/4)]`}
      >
      <article className="portfolio-card flex min-w-0 snap-start flex-col rounded-xl p-4">
        <div className="portfolio-thumb mb-3 aspect-[4/3] shrink-0 overflow-hidden rounded-lg">
          <img
            src={certificateImage.url}
            alt="B M Rizwan’s Commonwealth Bank Introduction to Software Engineering Job Simulation certificate"
            loading="lazy"
            width={1920}
            height={1359}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="flex flex-1 flex-col gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="grid size-6 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/25">
                <Briefcase className="size-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-[0.15em] text-primary uppercase">Job simulation</p>
                <p className="mt-1 text-xs text-muted-foreground">Commonwealth Bank · Forage</p>
              </div>
            </div>
            <h3 className="mt-3 font-display text-sm font-semibold leading-snug">
              Introduction to Software Engineering Job Simulation
            </h3>
            <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <CalendarDays className="size-3.5 shrink-0 text-primary" /> Completed December 17, 2026
            </p>
            <ul className="mt-3 grid gap-1.5 text-xs leading-relaxed text-desc-text">
              {simulationTasks.map((task) => (
                <li key={task} className="flex items-center gap-2">
                  <Check className="size-3.5 shrink-0 text-accent" /> {task}
                </li>
              ))}
            </ul>
          </div>
          <Button asChild variant="outline" size="sm" className="mt-auto w-full rounded-full">
            <a href="https://www.theforage.com/completion-certificates/2sNmYuurxgpFYawco/wJMjCSKFhuj97x6F3_2sNmYuurxgpFYawco_6b22bcc665e16327b53e3d5d_1797522595660_completion_certificate.pdf" target="_blank" rel="noreferrer">
              View certificate <ExternalLink />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
        </div>
      </article>

      <article className="portfolio-card flex min-w-0 snap-start flex-col rounded-xl p-4">
        <div className="portfolio-thumb mb-3 aspect-[4/3] shrink-0 overflow-hidden rounded-lg">
          <img
            src={hpeCertificateImage.url}
            alt="B M Rizwan’s HPE Software Engineering Job Simulation certificate"
            loading="lazy"
            width={1086}
            height={768}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="flex flex-1 flex-col gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="grid size-6 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/25">
                <Briefcase className="size-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-[0.15em] text-primary uppercase">Job simulation</p>
                <p className="mt-1 text-xs text-muted-foreground">HPE · Forage</p>
              </div>
            </div>
            <h3 className="mt-3 font-display text-sm font-semibold leading-snug">
              Software Engineering Job Simulation
            </h3>
            <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <CalendarDays className="size-3.5 shrink-0 text-primary" /> Completed December 18, 2026
            </p>
            <ul className="mt-3 grid gap-1.5 text-xs leading-relaxed text-desc-text">
              {hpeSimulationTasks.map((task) => (
                <li key={task} className="flex items-center gap-2">
                  <Check className="size-3.5 shrink-0 text-accent" /> {task}
                </li>
              ))}
            </ul>
          </div>
          <Button asChild variant="outline" size="sm" className="mt-auto w-full rounded-full">
            <a href="https://www.theforage.com/completion-certificates/fgHAi6dLhpRsGKyyN/da2T3WZCbMAJD7bNB_fgHAi6dLhpRsGKyyN_6b22bcc665e16327b53e3d5d_1797609889032_completion_certificate.pdf" target="_blank" rel="noreferrer">
              View certificate <ExternalLink />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
        </div>
      </article>

      <article className="portfolio-card flex min-w-0 snap-start flex-col rounded-xl p-4">
        <div className="portfolio-thumb mb-3 aspect-[4/3] shrink-0 overflow-hidden rounded-lg">
          <img
            src={walmartCertificateImage.url}
            alt="B M Rizwan’s Walmart Global Tech Advanced Software Engineering Job Simulation certificate"
            loading="lazy"
            width={1086}
            height={768}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="flex flex-1 flex-col gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="grid size-6 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/25">
                <Briefcase className="size-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-[0.15em] text-primary uppercase">Job simulation</p>
                <p className="mt-1 text-xs text-muted-foreground">Walmart Global Tech · Forage</p>
              </div>
            </div>
            <h3 className="mt-3 font-display text-sm font-semibold leading-snug">
              Advanced Software Engineering Job Simulation
            </h3>
            <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <CalendarDays className="size-3.5 shrink-0 text-primary" /> Completed December 22, 2026
            </p>
            <ul className="mt-3 grid gap-1.5 text-xs leading-relaxed text-desc-text">
              {walmartSimulationTasks.map((task) => (
                <li key={task} className="flex items-center gap-2">
                  <Check className="size-3.5 shrink-0 text-accent" /> {task}
                </li>
              ))}
            </ul>
          </div>
          <Button asChild variant="outline" size="sm" className="mt-auto w-full rounded-full">
            <a href="https://www.theforage.com/completion-certificates/prBZoAihniNijyD6d/oX6f9BbCL9kJDJzfg_prBZoAihniNijyD6d_6b22bcc665e16327b53e3d5d_1797959595036_completion_certificate.pdf" target="_blank" rel="noreferrer">
              View certificate <ExternalLink />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
        </div>
      </article>

      <article className="portfolio-card flex min-w-0 snap-start flex-col rounded-xl p-4">
        <div className="portfolio-thumb mb-3 aspect-[4/3] shrink-0 overflow-hidden rounded-lg">
          <img
            src={dataScienceCertificateImage.url}
            alt="B M Rizwan’s Commonwealth Bank Introduction to Data Science Job Simulation certificate"
            loading="lazy"
            width={1086}
            height={768}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="flex flex-1 flex-col gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="grid size-6 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/25">
                <Briefcase className="size-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-[0.15em] text-primary uppercase">Job simulation</p>
                <p className="mt-1 text-xs text-muted-foreground">Commonwealth Bank · Forage</p>
              </div>
            </div>
            <h3 className="mt-3 font-display text-sm font-semibold leading-snug">
              Introduction to Data Science Job Simulation
            </h3>
            <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <CalendarDays className="size-3.5 shrink-0 text-primary" /> Completed December 23, 2026
            </p>
            <ul className="mt-3 grid gap-1.5 text-xs leading-relaxed text-desc-text">
              {dataScienceSimulationTasks.map((task) => (
                <li key={task} className="flex items-center gap-2">
                  <Check className="size-3.5 shrink-0 text-accent" /> {task}
                </li>
              ))}
            </ul>
          </div>
          <Button asChild variant="outline" size="sm" className="mt-auto w-full rounded-full">
            <a href="https://www.theforage.com/completion-certificates/2sNmYuurxgpFYawco/smwfytX3mcLboA9bf_2sNmYuurxgpFYawco_6b22bcc665e16327b53e3d5d_1798041228506_completion_certificate.pdf" target="_blank" rel="noreferrer">
              View certificate <ExternalLink />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
        </div>
      </article>

      <article className="portfolio-card flex min-w-0 snap-start flex-col rounded-xl p-4">
        <div className="portfolio-thumb mb-3 aspect-[4/3] shrink-0 overflow-hidden rounded-lg">
          <img
            src={ventureCertificateImage.url}
            alt="B M Rizwan’s H2 Ventures Venture Capital Job Simulation certificate"
            loading="lazy"
            width={1086}
            height={768}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="flex flex-1 flex-col gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="grid size-6 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/25">
                <Briefcase className="size-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-[0.15em] text-primary uppercase">Job simulation</p>
                <p className="mt-1 text-xs text-muted-foreground">H2 Ventures · Forage</p>
              </div>
            </div>
            <h3 className="mt-3 font-display text-sm font-semibold leading-snug">
              Venture Capital Job Simulation
            </h3>
            <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <CalendarDays className="size-3.5 shrink-0 text-primary" /> Completed December 25, 2026
            </p>
            <ul className="mt-3 grid gap-1.5 text-xs leading-relaxed text-desc-text">
              {ventureSimulationTasks.map((task) => (
                <li key={task} className="flex items-center gap-2">
                  <Check className="size-3.5 shrink-0 text-accent" /> {task}
                </li>
              ))}
            </ul>
          </div>
          <Button asChild variant="outline" size="sm" className="mt-auto w-full rounded-full">
            <a href="https://www.theforage.com/completion-certificates/asssyu2DSzKZgJhut/HkzdjFN4mabt7vRSx_asssyu2DSzKZgJhut_6b22bcc665e16327b53e3d5d_1798207948959_completion_certificate.pdf" target="_blank" rel="noreferrer">
              View certificate <ExternalLink />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
        </div>
      </article>

      <article className="portfolio-card flex min-w-0 snap-start flex-col rounded-xl p-4">
        <div className="portfolio-thumb mb-3 aspect-[4/3] shrink-0 overflow-hidden rounded-lg">
          <img
            src={cloudCertificateImage.url}
            alt="B M Rizwan’s Datacom Introduction to Cloud Job Simulation certificate"
            loading="lazy"
            width={1086}
            height={768}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="flex flex-1 flex-col gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="grid size-6 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/25">
                <Briefcase className="size-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] tracking-[0.15em] text-primary uppercase">Job simulation</p>
                <p className="mt-1 text-xs text-muted-foreground">Datacom · Forage</p>
              </div>
            </div>
            <h3 className="mt-3 font-display text-sm font-semibold leading-snug">
              Introduction to Cloud Job Simulation
            </h3>
            <p className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <CalendarDays className="size-3.5 shrink-0 text-primary" /> Completed December 25, 2026
            </p>
            <ul className="mt-3 grid gap-1.5 text-xs leading-relaxed text-desc-text">
              {cloudSimulationTasks.map((task) => (
                <li key={task} className="flex items-center gap-2">
                  <Check className="size-3.5 shrink-0 text-accent" /> {task}
                </li>
              ))}
            </ul>
          </div>
          <Button asChild variant="outline" size="sm" className="mt-auto w-full rounded-full">
            <a href="https://www.theforage.com/completion-certificates/gCW7Xki5Y3vNpBmnn/qsuRRyXDZ7Dj2QFx4_gCW7Xki5Y3vNpBmnn_6b22bcc665e16327b53e3d5d_1798210799232_completion_certificate.pdf" target="_blank" rel="noreferrer">
              View certificate <ExternalLink />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
        </div>
      </article>

      </div>
      <div className="mt-4 flex items-center justify-center gap-3">
        <button type="button" onClick={() => careerSlider.slide(-1)} disabled={!careerSlider.canScroll[0]} aria-label="Previous career certificates" className={carouselArrowClass}>
          <ChevronLeft className="size-5" />
        </button>
        <div className="flex items-center gap-1.5">
          {["Commonwealth Bank", "HPE", "Walmart Global Tech", "Commonwealth Bank Data Science", "H2 Ventures", "Datacom"].map((provider, index) => (
            <button key={provider} type="button" onClick={() => careerSlider.goTo(index)} aria-label={`Show ${provider} career certificate`} aria-current={index === careerSlider.active ? "true" : undefined} className={index === careerSlider.active ? carouselDotActiveClass : carouselDotClass} />
          ))}
        </div>
        <button type="button" onClick={() => careerSlider.slide(1)} disabled={!careerSlider.canScroll[1]} aria-label="Next career certificates" className={carouselArrowClass}>
          <ChevronRight className="size-5" />
        </button>
      </div>
      </div>

      <div className="glass-card mt-10 flex flex-wrap items-center justify-between gap-6 rounded-3xl p-8">
        <div>
          <h3 className="font-display text-2xl font-bold">Let&apos;s build something together.</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Have a project, a role, or an idea in mind? I&apos;d love to hear about it.
          </p>
        </div>
        <Button asChild size="lg" className="rounded-full">
          <a href="#contact">
            Start a conversation <ArrowRight />
          </a>
        </Button>
      </div>
    </Section>
  );
}