import { ROUTES } from './routes';
import type { RouteDefinition } from './routes';

export interface NavigationLink {
  href: string;
  label: string;
  route: RouteDefinition;
  nested?: boolean;
}

const link = (
  route: RouteDefinition,
  label: string,
  options: Pick<NavigationLink, 'nested'> = {},
): NavigationLink => ({
  href: route.path,
  label,
  route,
  ...options,
});

export const navigationLinks = [
  link(ROUTES.home, 'Home'),
  link(ROUTES.materials, 'Course Materials'),
  link(ROUTES.project, 'Project'),
  // `nested`: detail pages (/recitations/3) keep this link highlighted.
  link(ROUTES.recitations, 'Recitation Classes', { nested: true }),
  link(ROUTES.team, 'Teaching Team'),
  link(ROUTES.mentors, 'Mentors'),
  link(ROUTES.contact, 'Contact Us'),
];

export function isNavLinkActive(navLink: NavigationLink, pathname: string): boolean {
  return (
    navLink.route.matches.includes(pathname) ||
    (Boolean(navLink.nested) && pathname.startsWith(`${navLink.route.path}/`))
  );
}

/** Shorter list with its own wording, used in the footer. */
export const footerLinks = [
  link(ROUTES.home, 'Home Page'),
  link(ROUTES.materials, 'Course Materials'),
  link(ROUTES.recitations, 'Recitation Classes'),
  link(ROUTES.team, 'Meet the Teaching Team'),
  link(ROUTES.contact, 'Contact Us'),
];
