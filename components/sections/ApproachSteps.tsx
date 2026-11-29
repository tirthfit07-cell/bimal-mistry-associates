import type { ApproachStep } from "@/content/types";

interface ApproachStepsProps {
  steps: ApproachStep[];
}

export function ApproachSteps({ steps }: ApproachStepsProps) {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
      {steps.map((step) => (
        <li
          key={step.stepNumber}
          className="flex flex-col rounded-sm border border-[#E5DFD3] bg-[#FFFFFF] p-6"
        >
          <span className="font-serif text-2xl font-semibold text-[#7A5C21]">
            {step.stepNumber}
          </span>
          <div
            aria-hidden="true"
            className="my-3 h-px w-10 bg-[#C6A15B]"
          />
          <h3 className="font-serif text-lg font-semibold text-[#1A1A1A]">
            {step.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A]">
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
