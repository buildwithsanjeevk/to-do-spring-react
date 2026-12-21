import { apiClient } from '../../api/axios';

import type { CategoryResponse } from './category.type';

export async function getCategories(): Promise<CategoryResponse[]> {
  const { data } = await apiClient.get<CategoryResponse[]>('/categories');

  return data;
}
