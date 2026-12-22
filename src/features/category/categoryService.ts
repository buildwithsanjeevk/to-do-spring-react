import { apiClient } from '../../api/axios';

import type { CategoryResponse, CreateCategoryRequest } from './category.type';

export async function getCategoriesApi(): Promise<CategoryResponse[]> {
  const { data } = await apiClient.get<CategoryResponse[]>('/categories');

  return data;
}

export async function createCategoryApi(
  request: CreateCategoryRequest,
): Promise<CategoryResponse> {
  const { data } = await apiClient.post<CategoryResponse>(
    `/categories`,
    request,
  );

  return data;
}

export async function updateCategoryApi(
  id: string,
  request: CreateCategoryRequest,
): Promise<CategoryResponse> {
  const { data } = await apiClient.put<CategoryResponse>(
    `/categories/${id}`,
    request,
  );

  return data;
}

export async function updateCategoryStatusApi(
  id: string,
  newStatus: boolean,
): Promise<CategoryResponse> {
  const { data } = await apiClient.patch<CategoryResponse>(
    `/categories/${id}/status`,
    {
      active: newStatus,
    },
  );
  return data;
}

export async function deleteCategoryApi(id: string): Promise<void> {
  await apiClient.delete(`/categories/${id}`);
}
