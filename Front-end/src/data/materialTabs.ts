export type MaterialTabId =
  | "lecture-notes"
  | "assignments"
  | "quizzes"
  | "sample-exams";

interface MaterialTab {
  id: MaterialTabId;
  label: string;
  shortLabel: string;
  emptyMessage: string;
}

export const materialTabs: MaterialTab[] = [
  {
    id: "lecture-notes",
    label: "Lecture Notes",
    shortLabel: "Notes",
    emptyMessage: "No lecture notes have been published yet.",
  },
  {
    id: "assignments",
    label: "Assignments",
    shortLabel: "Assignments",
    emptyMessage: "No assignments have been published yet.",
  },
  {
    id: "quizzes",
    label: "Quizzes",
    shortLabel: "Quizzes",
    emptyMessage: "No quizzes have been published yet.",
  },
  {
    id: "sample-exams",
    label: "Sample Exams",
    shortLabel: "Exams",
    emptyMessage: "No sample exams have been published yet.",
  },
];
