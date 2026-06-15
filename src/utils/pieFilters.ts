/**
 * Shared pie filtering utilities
 */

import { Pie } from '../types/pie';

export function filterPiesByQuery(pies: Pie[], query: string): Pie[] {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) {
    return pies;
  }

  return pies.filter(
    (pie) =>
      pie.name.toLowerCase().includes(normalizedQuery) ||
      pie.description.toLowerCase().includes(normalizedQuery)
  );
}
