import { programs } from "@/data/programs";
import { ProgramCard } from "@/components/home/programs/ProgramCard";

export function ProgramsGrid() {
  return (
    <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 tablet:grid-cols-3 xl:grid-cols-5">
      {programs.map((program) => (
        <li key={program.slug}>
          <ProgramCard program={program} />
        </li>
      ))}
    </ul>
  );
}
