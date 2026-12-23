import type { MaterialTabId } from "../data/materialTabs";

interface MaterialInput {
  id?: string | number | null;
  number?: string | number | null;
  category?: string | null;
  category_display?: string | null;
  categoryDisplay?: string | null;
  title?: string | null;
  description?: string | null;
  url?: string | null;
  file_url?: string | null;
  file?: string | null;
  type?: string | null;
  file_type?: string | null;
  size?: string | null;
  file_size?: string | null;
}

export interface NormalizedMaterial extends MaterialInput {
  id: string | number;
  number: string | number;
  url: string;
  type: string;
  size: string;
}

function normalizeText(value: unknown) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[_-]+/g, " ");
}

export function getMaterialCategory(material: MaterialInput): MaterialTabId {
  const cat = material.category ? String(material.category).toLowerCase() : "";

  if (cat === "assignment" || cat === "assignments" || cat === "homework") {
    return "assignments";
  }

  if (cat === "quiz" || cat === "quizzes") {
    return "quizzes";
  }

  if (
    cat === "sample_exam" ||
    cat === "sample-exams" ||
    cat === "exam" ||
    cat === "exams"
  ) {
    return "sample-exams";
  }

  if (
    cat === "lecture_note" ||
    cat === "lecture-notes" ||
    cat === "note" ||
    cat === "notes"
  ) {
    return "lecture-notes";
  }

  const searchableText = [
    material.category_display,
    material.categoryDisplay,
    material.title,
    material.description,
  ]
    .map(normalizeText)
    .filter(Boolean)
    .join(" ");

  if (/\b(exam|sample exam|past paper)s?\b/.test(searchableText)) {
    return "sample-exams";
  }

  if (/\bquiz(zes)?\b/.test(searchableText)) {
    return "quizzes";
  }

  if (
    /\b(assignment|homework|problem set|exercise|worksheet)s?\b/.test(
      searchableText,
    )
  ) {
    return "assignments";
  }

  return "lecture-notes";
}

export function normalizeMaterial(material: MaterialInput, index: number): NormalizedMaterial {
  return {
    ...material,
    id: material.id ?? `${getMaterialCategory(material)}-${index}`,
    number: material.number ?? String(index + 1).padStart(2, "0"),
    url: material.url ?? material.file_url ?? material.file ?? "#",
    type: material.type ?? material.file_type ?? "PDF",
    size: material.size ?? material.file_size ?? "",
  };
}
