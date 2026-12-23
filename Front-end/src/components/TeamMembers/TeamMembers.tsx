import TeamMemberCard from '../TeamMemberCard/TeamMemberCard';
import CountBadge from '../CountBadge/CountBadge';
import type { TeamCategory, TeamMember } from '../../data/teamMembers';
import styles from './TeamMembers.module.css';

type RoleConfig = Record<string, { label?: string; description?: string } | undefined>;

interface RoleGroup {
  id?: never;
  role: string;
  label: string;
  description?: string;
  members: TeamMember[];
}

type TeamGroup = (TeamCategory & { role?: never }) | RoleGroup;

interface TeamMembersProps {
  categories?: TeamCategory[];
  members?: TeamMember[];
  eyebrow?: string;
  title?: string;
  description?: string;
  roleOrder?: readonly string[];
  roleConfig?: RoleConfig;
}

const DEFAULT_ROLE_CONFIG: RoleConfig = {
  Professor: {
    label: 'Professor',
    description: 'Course instructor and academic lead.',
  },
  HTA: {
    label: 'Head Teaching Assistants',
    description: 'Coordinating the teaching assistant team and course support.',
  },
  TA: {
    label: 'Teaching Assistants',
    description: 'Supporting tutorials, exercises, assignments, and student questions.',
  },
};

const DEFAULT_ROLE_ORDER = ['Professor', 'HTA', 'TA'];

const GRID_VARIANTS: Record<string, string | undefined> = {
  professor: styles.professorGrid,
  hta: styles.htaGrid,
  ta: styles.taGrid,
};

function groupMembersByRole(members: TeamMember[], roleOrder: readonly string[], roleConfig: RoleConfig): RoleGroup[] {
  const groupedMembers = members.reduce<Record<string, TeamMember[]>>((groups, member) => {
    const role = member.role || 'Other';

    if (!groups[role]) {
      groups[role] = [];
    }

    groups[role].push(member);
    return groups;
  }, {});

  const configuredRoles = roleOrder.filter((role) => groupedMembers[role]?.length);
  const remainingRoles = Object.keys(groupedMembers).filter(
    (role) => !configuredRoles.includes(role),
  );

  return [...configuredRoles, ...remainingRoles].map((role) => ({
    role,
    label: roleConfig[role]?.label || role,
    description: roleConfig[role]?.description,
    members: groupedMembers[role],
  }));
}

function TeamMembers({
  categories = [],
  members = [],
  eyebrow = 'Course team',
  title = 'Teaching Team',
  description = 'Meet the people supporting you throughout the course.',
  roleOrder = DEFAULT_ROLE_ORDER,
  roleConfig = DEFAULT_ROLE_CONFIG,
}: TeamMembersProps) {
  const groups: TeamGroup[] = categories.length > 0
    ? categories
    : groupMembersByRole(members, roleOrder, roleConfig);

  const allMembers = categories.length > 0
    ? categories.flatMap((cat) => cat.members)
    : members;
  const memberCount = allMembers.length;

  if (!memberCount) {
    return null;
  }

  return (
    <section className={styles.section} aria-labelledby="team-title">
      <div className={styles.panel}>
        <header className={styles.header}>
          <div className={styles.headingCopy}>
            <p className={styles.eyebrow}>{eyebrow}</p>
            <h1 id="team-title" className={styles.title}>
              {title}
            </h1>
            {description && <p className={styles.description}>{description}</p>}
          </div>

          <CountBadge
            value={memberCount}
            label={memberCount === 1 ? 'Member' : 'Members'}
            ariaLabel={`${memberCount} team members`}
          />
        </header>

        <div className={styles.groups}>
          {groups.map((group) => (
            <section className={styles.group} key={group.id || group.role}>
              <div className={styles.groupHeader}>
                <div className={styles.groupHeading}>
                  <h2 className={styles.groupTitle}>{group.label}</h2>
                  {group.description && (
                    <p className={styles.groupDescription}>{group.description}</p>
                  )}
                </div>
              </div>

              <div className={`${styles.grid} ${GRID_VARIANTS[(group.id || group.role || "").toLowerCase()] || styles.taGrid}`}>
                {group.members.map((member) => (
                  <TeamMemberCard
                    key={member.id}
                    name={member.name}
                    role={member.role}
                    badge={member.badge || member.role}
                    focus={member.focus}
                    image={member.image}
                    email={member.email}
                    telegram={member.telegram}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TeamMembers;
