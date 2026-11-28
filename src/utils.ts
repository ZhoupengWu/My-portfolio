export const STATUS_LABELS = {
  'in-progress': 'In progress',
  completed: 'Completed',
} as const;

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });

export const formatPeriod = (start: Date, end?: Date) =>
  end ? `${formatDate(start)} – ${formatDate(end)}` : formatDate(start);

/**
 * Clean path of the current page: no `.html` (the build writes one file per page), no `/index`
 * and no trailing slash, except for the home page, which is `/`.
 */
export const normalizePath = (pathname: string) => pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/+$/, '') || '/';
