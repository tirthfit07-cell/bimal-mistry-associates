import { Download, FileCheck2 } from "lucide-react";
import type { ResourceDocument } from "@/content/types";

interface ResourceCardProps {
  resource: ResourceDocument;
  downloadLabel: string;
}

export function ResourceCard({ resource, downloadLabel }: ResourceCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-sm border border-[#E5DFD3] bg-[#FFFFFF] p-7 transition-colors hover:border-[#C6A15B]">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#7A5C21]">
            <FileCheck2 aria-hidden="true" className="h-4 w-4" />
            <span>{resource.category}</span>
          </span>
          {resource.isPlaceholder && (
            <span className="rounded-sm border border-[#C6A15B] bg-[#F7F5F0] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#1A1A1A]">
              Placeholder PDF
            </span>
          )}
        </div>

        <h2 className="mt-4 font-serif text-xl font-semibold text-[#1A1A1A]">
          {resource.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#4A4A4A]">
          {resource.description}
        </p>
      </div>

      <div className="mt-6 border-t border-[#E5DFD3] pt-4">
        <a
          href={resource.filePath}
          download={resource.fileName}
          className="inline-flex items-center gap-2 rounded-sm bg-[#151515] px-4 py-2.5 text-sm font-semibold text-[#EDE6D6] transition-colors hover:bg-[#C6A15B] hover:text-[#151515]"
        >
          <Download aria-hidden="true" className="h-4 w-4" />
          <span>{downloadLabel}</span>
        </a>
      </div>
    </article>
  );
}
