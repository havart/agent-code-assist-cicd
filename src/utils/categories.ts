/**
 * Shared category labels and metadata
 */

import { Pie } from '../types/pie';

export type PieCategory = Pie['category'];

export interface CategoryInfo {
  slug: PieCategory;
  title: string;
  description: string;
}

export const CATEGORIES: CategoryInfo[] = [
  { slug: 'fruit', title: 'Fruit Pies', description: 'Fresh, seasonal fruit pies' },
  { slug: 'cheesecake', title: 'Cheesecakes', description: 'Rich, creamy cheesecakes' },
  { slug: 'seasonal', title: 'Seasonal Pies', description: 'Holiday favorites' },
];

const CATEGORY_TITLES: Record<PieCategory, string> = {
  fruit: 'Fruit Pies',
  cheesecake: 'Cheesecakes',
  seasonal: 'Seasonal Pies',
};

export function getCategoryTitle(category: string | undefined): string {
  if (category && category in CATEGORY_TITLES) {
    return CATEGORY_TITLES[category as PieCategory];
  }
  return 'All Pies';
}

export function isPieCategory(category: string | undefined): category is PieCategory {
  return category === 'fruit' || category === 'cheesecake' || category === 'seasonal';
}
