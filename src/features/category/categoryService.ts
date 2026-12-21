import { apiClient } from '../../api/axios';

import type { CategoryResponse, CreateCategoryRequest } from './category.type';

export async function getCategoriesApi(): Promise<CategoryResponse[]> {
  const { data } = await apiClient.get<CategoryResponse[]>('/categories');

  return data;
}

export async function updateCategoryApi(
  id: string,
  request: CreateCategoryRequest,
): Promise<CategoryResponse> {
  const { data } = await apiClient.put(`/categories/${id}`, request);

  return data;
}
