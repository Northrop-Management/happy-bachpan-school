import type { ProgramData } from "@/types/program";
import { kindergartenProgramData } from "@/data/programs/kindergarten";
import { nurseryProgramData } from "@/data/programs/nursery";
import { playGroupProgramData } from "@/data/programs/play-group";
import { preNurseryProgramData } from "@/data/programs/pre-nursery";
import { toddlersProgramData } from "@/data/programs/toddlers";

const programPageData: Partial<Record<string, ProgramData>> = {
  toddlers: toddlersProgramData,
  "play-group": playGroupProgramData,
  "pre-nursery": preNurseryProgramData,
  nursery: nurseryProgramData,
  kindergarten: kindergartenProgramData,
};

export function getProgramPageData(slug: string): ProgramData | undefined {
  return programPageData[slug];
}
