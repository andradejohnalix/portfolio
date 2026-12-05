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

  return (
    <section aria-label="Project UI Showcase" className="mt-6 overflow-hidden rounded-[12px] border border-[#27272A] bg-[#141417]/80 p-4">
      <div className="mb-3 flex items-center justify-between px-1">
        <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.12em] text-[#E5C07B]">
          LIVE UI SHOWCASE
        </span>
        <span className="font-[family-name:var(--font-jetbrains-mono)] text-[11px] text-[#A1A1AA]">
          {slides.length} SCREENSHOT{slides.length === 1 ? "" : "S"}
        </span>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-2 [scrollbar-color:#27272A_transparent] [scrollbar-width:thin]">
        {slides.map((slide) => (
          <a
            key={slide.id}
            href="#projects"
            onClick={() => onSelectProject?.(slide.projectId)}
            className="group relative block w-[260px] shrink-0 overflow-hidden rounded-[8px] border border-[#27272A] bg-[#0C0C0E] transition hover:border-[#E5C07B]/70 sm:w-[300px]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#0C0C0E]">
              <img
                src={slide.url}
                alt={`${slide.title} interface preview`}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-center justify-between border-t border-[#27272A] px-3 py-2">
              <span className="truncate text-xs font-medium text-[#FAFAF9] group-hover:text-[#E5C07B]">
                {slide.title}
              </span>
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-wider text-[#A1A1AA]">
                {slide.category}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
