import FileCard from '../FileCard/FileCard';
import type { ResourceItem, ResourceVariant } from '../FileCard/FileCard';
import CountBadge from '../CountBadge/CountBadge';
import styles from './ResourceList.module.css';

interface ResourceListProps {
  title: string;
  description?: string;
  items?: readonly ResourceItem[];
  variant?: ResourceVariant;
  unit?: string;
  pluralUnit?: string;
  loading?: boolean;
  loadFailed?: boolean;
  emptyMessage?: string;
}

/**
 * Shared layout for resource pages (course materials, tutorial sessions…).
 * Renders a page heading with an item counter and a list of <FileCard />.
 */
function ResourceList({
  title,
  description,
  items = [],
  variant = 'document',
  unit = 'file',
  pluralUnit = `${unit}s`,
  loading = false,
  loadFailed = false,
  emptyMessage = 'Nothing has been published yet.',
}: ResourceListProps) {
  const count = items.length;
  const countLabel = count === 1 ? unit : pluralUnit;
  const countReady = !loading && !loadFailed;

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>{title}</h1>
          {description && <p className={styles.subtitle}>{description}</p>}
        </div>

        <CountBadge
          busy={loading}
          valueHidden
          value={countReady ? count : '—'}
          label={countLabel}
          ariaLabel={
            loading
              ? `Loading ${pluralUnit.toLowerCase()} count`
              : loadFailed
                ? `${pluralUnit} count unavailable`
                : `${count} ${countLabel}`
          }
        />
      </header>

      {count > 0 ? (
        <section className={styles.list} aria-label={title}>
          {items.map((item) => (
            <FileCard
              key={item.id}
              file={item}
              variant={variant}
              headingLevel={2}
            />
          ))}
        </section>
      ) : (
        <div className={styles.empty} role="status">{emptyMessage}</div>
      )}
    </div>
  );
}

export default ResourceList;
