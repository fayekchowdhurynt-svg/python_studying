import type { Module } from "../types/content";
import module01 from "./modules/module-01.json";
import module02 from "./modules/module-02.json";
import module03 from "./modules/module-03.json";
import module04 from "./modules/module-04.json";
import module05 from "./modules/module-05.json";
import module06 from "./modules/module-06.json";
import module07 from "./modules/module-07.json";
import module08 from "./modules/module-08.json";
import module09 from "./modules/module-09.json";
import module10 from "./modules/module-10.json";
import module11 from "./modules/module-11.json";
import module12 from "./modules/module-12.json";

// Kept as a static list (not a dynamic glob) so module order is explicit
// and intentional rather than filesystem-dependent.
export const MODULES: Module[] = [
  module01, module02, module03, module04, module05, module06,
  module07, module08, module09, module10, module11, module12,
] as unknown as Module[];

export function getModuleById(id: string): Module | undefined {
  return MODULES.find((m) => m.id === id);
}

export function getLessonById(lessonId: string) {
  for (const module of MODULES) {
    const lesson = module.lessons.find((l) => l.id === lessonId);
    if (lesson) return { module, lesson };
  }
  return undefined;
}

export function totalLessonCount(): number {
  return MODULES.reduce((sum, m) => sum + m.lessons.length, 0);
}
