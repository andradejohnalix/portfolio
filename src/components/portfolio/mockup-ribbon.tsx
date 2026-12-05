"use client";
import type { Project } from "@/lib/projects";

type MockupRibbonProps = {
  projects: Project[];
  onSelectProject?: (projectId: string) => void;
};

export function MockupRibbon({ projects, onSelectProject }: MockupRibbonProps) {
  const slides = projects.flatMap((project) =>
    project.image_urls.map((url, index) => ({
      id: `${project.id}-${index}`,
      projectId: project.id,
      title: project.title,
      category: project.category,
      url,
    }))
  );

  if (slides.length === 0) {
    return null;
  }

  const midpoint = Math.ceil(slides.length / 2);
  const topRow = slides.slice(0, midpoint);
  const bottomRow = slides.slice(midpoint);

  const renderCard = (slide: (typeof slides)[number]) => (
    <a
      key={slide.id}
      href="#portfolio"
      onClick={() => onSelectProject?.(slide.projectId)}
      className="group relative block w-[260px] shrink-0 overflow-hidden rounded-[12px] border border-[rgba(139,92,246,0.2)] bg-[#0B0A1F] transition hover:border-[#A78BFA] sm:w-[300px]"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-[#13112B]">
        <img
          src={slide.url}
          alt={`${slide.title} interface preview`}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex items-center justify-between border-t border-[rgba(139,92,246,0.16)] px-3.5 py-2.5">
        <span className="truncate text-xs font-medium text-white group-hover:text-[#C4B5FD]">
          {slide.title}
        </span>
        <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-wider text-[#A5B4FC]">
          {slide.category}
        </span>
      </div>
    </a>
  );

  return (
    <section
      aria-label="Project UI Showcase"
      className="mt-8 overflow-hidden rounded-[18px] border border-[rgba(139,92,246,0.18)] bg-[rgba(22,19,54,0.72)] p-4 backdrop-blur-md sm:p-5"
    >
      <div className="mb-4 flex items-center justify-between px-1">
        <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.12em] text-[#A78BFA]">
          LIVE UI SHOWCASE
        </span>
        <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-[#9CA3AF]">
          {slides.length} SCREENSHOT{slides.length === 1 ? "" : "S"}
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex gap-3 overflow-x-auto pb-1 [scrollbar-color:rgba(139,92,246,0.35)_transparent] [scrollbar-width:thin]">
          {topRow.map(renderCard)}
        </div>
        {bottomRow.length > 0 && (
          <div className="flex gap-3 overflow-x-auto pb-1 pl-8 [scrollbar-color:rgba(139,92,246,0.35)_transparent] [scrollbar-width:thin]">
            {bottomRow.map(renderCard)}
          </div>
        )}
      </div>
    </section>
  );
}
