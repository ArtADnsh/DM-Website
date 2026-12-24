import {
  AnnouncementIcon,
  CheckCircleIcon,
  DownloadIcon,
  MegaphoneIcon,
} from "../../components/icons";
import type { CSSProperties } from "react";

import ClassroomGallery from "../../components/ClassroomGallery/ClassroomGallery";
import { homeContent } from "../../data/homeContent";
import { courseSyllabus } from "../../data/courseSyllabus";
import { fetchCourseFiles, fetchAnnouncement } from "../../api";
import { useApiData } from "../../hooks/useApiData";
import { ROUTES } from "../../data/routes";
import styles from "./Home.module.css";

type SyllabusStyle = CSSProperties & {
  "--module-color-light": string;
  "--module-color-dark": string;
};

const isAnnouncement = (value: unknown): boolean =>
  value === null || (typeof value === "object" && !Array.isArray(value));

function Home() {
  const { gallery, course } = homeContent;

  const announcementState = useApiData(fetchAnnouncement, {
    isValid: isAnnouncement,
  });
  const filesState = useApiData(fetchCourseFiles);

  const isLoading = announcementState.loading || filesState.loading;
  const announcementLoadFailed = announcementState.failed;
  const filesLoadFailed = filesState.failed;
  const announcement = announcementState.data?.is_active
    ? announcementState.data
    : null;
  const latestFiles = isLoading ? [] : (filesState.data ?? []).slice(0, 2);

  const courseFacts: { label: string; value: string }[] = [
    { label: "Instructor", value: course.professor },
    { label: "University", value: course.university },
    { label: "Department", value: course.department },
    { label: "Semester", value: course.semester },
    { label: "Lecture schedule", value: course.schedule },
  ];

  return (
    <div className={styles.home}>
      {/* HERO SECTION: SLIDESHOW + LATEST UPDATES WIDGET */}
      <section
        className={styles.heroSection}
        aria-labelledby="home-hero-title"
      >
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>Inside the classroom</p>
            <h1 id="home-hero-title">Classroom and updates</h1>
          </div>
          <p>
            Class photos, course announcements, and recently added materials.
          </p>
        </div>

        <div className={styles.heroGrid}>
          {/* LEFT: SLIDESHOW CAROUSEL WITH SENIOR UI EXPANDING PILL INDICATORS */}
          <ClassroomGallery gallery={gallery} />

          {/* RIGHT: LATEST UPDATES & RECITATIONS WIDGET */}
          <div className={styles.updatesWidget}>
            <div className={styles.widgetHeader}>
              <span className={styles.widgetBadge}>LIVE UPDATES</span>
              <h2>Upcoming & Recent</h2>
            </div>

            {/* Recitation Schedule Card or Course Announcement */}
            {isLoading ? (
              <div
                role="status"
                aria-label="Loading course updates"
                className={`${styles.recitationCard} ${styles.skeletonCard}`}
              >
                <div className={styles.skeletonTag} />
                <div className={styles.skeletonTitle} />
                <div className={styles.skeletonText} />
              </div>
            ) : announcementLoadFailed ? (
              <div className={styles.recitationCard} role="alert">
                <h3 className={styles.noAnnouncementTitle}>
                  Announcements could not be loaded
                </h3>
                <p className={styles.noAnnouncementSubtext}>
                  Please refresh the page to try again.
                </p>
              </div>
            ) : announcement && announcement.is_active ? (
              <div className={`${styles.recitationCard} ${styles.fadeIn}`}>
                <div className={styles.recitationHeader}>
                  <span className={styles.recitationTag}>
                    <MegaphoneIcon />
                    {announcement.title || "Course announcement"}
                  </span>
                </div>
                <p className={styles.announcementMessage}>
                  {announcement.message}
                </p>
                {announcement.link ? (
                  <a
                    href={announcement.link}
                    className={styles.recitationLink}
                    {...(announcement.link.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : { "data-internal-link": true })}
                  >
                    {announcement.link_text || "View details"}
                    <span aria-hidden="true">→</span>
                  </a>
                ) : null}
              </div>
            ) : (
              <div
                className={`${styles.recitationCard} ${styles.noAnnouncementCard} ${styles.fadeIn}`}
              >
                <div className={styles.recitationHeader}>
                  <span className={styles.noAnnouncementTag}>
                    <CheckCircleIcon />
                    ALL CAUGHT UP
                  </span>
                </div>
                <h3 className={styles.noAnnouncementTitle}>
                  No announcements right now
                </h3>
                <p className={styles.noAnnouncementSubtext}>
                  New course announcements will appear here.
                </p>
              </div>
            )}

            {/* Recent Files Download Box */}
            {!isLoading && filesLoadFailed && (
              <div className={styles.recentFilesBox} role="alert">
                <span className={styles.filesBoxTitle}>Recent materials</span>
                <p className={styles.noAnnouncementSubtext}>
                  Recent materials could not be loaded. Please refresh the page
                  to try again.
                </p>
              </div>
            )}
            {latestFiles.length > 0 && (
              <div className={styles.recentFilesBox}>
                <span className={styles.filesBoxTitle}>
                  <DownloadIcon />
                  Recent materials
                </span>
                <div className={styles.fileList}>
                  {latestFiles.map((file) => (
                    <div className={styles.fileItem} key={file.id}>
                      <div className={styles.fileMeta}>
                        <strong>{file.title}</strong>
                        <small>
                          {file.description || file.category_display}
                        </small>
                      </div>
                      <a
                        href={file.file_url || file.url}
                        download
                        className={styles.downloadBtn}
                        aria-label={`Download ${file.title}`}
                      >
                        Download
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* COURSE INFORMATION SECTION */}
      <section
        id="lectures"
        className={styles.courseCard}
        aria-labelledby="home-title"
      >
        <div className={styles.courseMain}>
          <p className={styles.eyebrow}>{course.eyebrow}</p>
          <h2 id="home-title" className={styles.title}>
            {course.title}
          </h2>
          <p className={styles.description}>{course.description}</p>
          <p className={styles.secondaryDescription}>
            {course.secondaryDescription}
          </p>

          <div className={styles.features} role="group" aria-label="Website resources">
            {course.features.map((feature) => (
              <span key={feature}>
                <AnnouncementIcon />
                {feature}
              </span>
            ))}
          </div>
        </div>

        <aside className={styles.courseFacts} aria-label="Course information">
          {courseFacts.map(({ label, value }) => (
            <div key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
          <a href={ROUTES.team.path} data-internal-link>
            Meet the teaching team
            <span aria-hidden="true">→</span>
          </a>
        </aside>
      </section>

      {/* INTERACTIVE COURSE SYLLABUS & TOPIC ROADMAP */}
      <section
        id="syllabus"
        className={styles.syllabusSection}
        aria-labelledby="syllabus-title"
      >
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>Syllabus</p>
            <h2 id="syllabus-title">Course topics</h2>
          </div>
          <p>
            The modules covered this semester, with the topics in each.
          </p>
        </div>

        <div className={styles.syllabusGrid}>
          {courseSyllabus.map((module) => (
            <article
              key={module.id}
              className={styles.syllabusCard}
              style={{
                "--module-color-light": module.color,
                "--module-color-dark": module.darkColor,
              } as SyllabusStyle}
            >
              <div className={styles.cardHeader}>
                <span className={styles.moduleBadge}>
                  Module {module.number}
                </span>
              </div>

              <h3 className={styles.moduleTitle}>{module.title}</h3>
              <p className={styles.moduleSubtitle}>{module.subtitle}</p>
              <p className={styles.moduleDesc}>{module.description}</p>

              <div className={styles.topicChips}>
                {module.topics.map((topic) => (
                  <span key={topic} className={styles.chip}>
                    {topic}
                  </span>
                ))}
              </div>

              <div className={styles.cardFooter}>
                <a
                  href={ROUTES.materials.path}
                  data-internal-link
                  className={styles.moduleCta}
                  aria-label={`View materials for ${module.title}`}
                >
                  View materials
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
