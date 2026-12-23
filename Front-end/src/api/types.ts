export interface RequestOptions {
  signal?: AbortSignal;
}

export type CourseCategory =
  | "assignment"
  | "quiz"
  | "project"
  | "sample_exam"
  | "lecture_note";

export interface CourseFileOptions extends RequestOptions {
  category?: CourseCategory | null;
}

export interface ApiFile {
  id: number;
  title: string;
  description: string;
  file: string | null;
  file_type: string;
  type: string;
  file_size: string;
  size: string;
  file_url: string;
  url: string;
  created_at: string;
}

export interface CourseFile extends ApiFile {
  category: CourseCategory;
  category_display: string;
}

export type RecitationFile = ApiFile;

export interface RecitationVideo {
  id: number;
  title: string;
  description: string;
  video_file: string | null;
  video_url: string | null;
  url: string;
  duration: string;
  created_at: string;
}

export interface RecitationClass {
  id: number;
  number: string;
  title: string;
  instructor: string;
  instructor_telegram: string;
  duration: string;
  date_time: string;
  location_or_link: string;
  description: string;
  files: RecitationFile[];
  videos: RecitationVideo[];
  created_at: string;
}

export interface CourseAnnouncement {
  id: number;
  title: string;
  message: string;
  link: string;
  link_text: string;
  is_active: boolean;
  updated_at: string;
}

export interface HealthResponse {
  status: string;
  message: string;
}
