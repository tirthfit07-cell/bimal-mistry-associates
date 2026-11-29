import { UserRound } from "lucide-react";
import type { TeamMember } from "@/content/types";

interface TeamCardProps {
  member: TeamMember;
}

export function TeamCard({ member }: TeamCardProps) {
  return (
    <article className="flex flex-col rounded-sm border border-[#E5DFD3] bg-[#FFFFFF] p-7">
      <div className="flex items-center gap-5">
        <div
          aria-label={member.photoAlt}
          className="flex h-20 w-20 shrink-0 items-center justify-center rounded-sm border border-[#C6A15B]/50 bg-[#151515] text-[#C6A15B]"
        >
          <UserRound aria-hidden="true" className="h-9 w-9" />
        </div>
        <div>
          <h2 className="font-serif text-xl font-semibold text-[#1A1A1A]">
            {member.name}
          </h2>
          <p className="mt-1 text-sm font-medium text-[#7A5C21]">
            {member.designation}
          </p>
          <p className="mt-1 text-xs text-[#4A4A4A]">{member.qualifications}</p>
        </div>
      </div>

      <div aria-hidden="true" className="my-5 h-px w-full bg-[#E5DFD3]" />

      <p className="text-sm leading-relaxed text-[#4A4A4A]">{member.bio}</p>

      <div className="mt-5">
        <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#1A1A1A]">
          Areas of Focus
        </h3>
        <ul className="mt-2.5 flex flex-wrap gap-2">
          {member.expertise.map((area) => (
            <li
              key={area}
              className="rounded-sm border border-[#E5DFD3] bg-[#F7F5F0] px-2.5 py-1 text-xs text-[#1A1A1A]"
            >
              {area}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
