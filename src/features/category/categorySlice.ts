import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { CategoryResponse, CreateCategoryRequest } from './category.type';
import {
  createCategoryApi,
  deleteCategoryApi,
  getCategoriesApi,
  updateCategoryApi,
  updateCategoryStatusApi,
} from './categoryService';

export const fetchCategories = createAsyncThunk<Array<CategoryResponse>, void>(
  'category/fetchCategory',
  async () => {
    return getCategoriesApi();
  },
);

export const createCategory = createAsyncThunk<
  CategoryResponse,
  { request: CreateCategoryRequest }
>('category/createCategory', async ({ request }) => {
  return createCategoryApi(request);
});

export const updateCategory = createAsyncThunk<
  CategoryResponse,
  { id: string; request: CreateCategoryRequest }
>('category/updateCategory', async ({ id, request }) => {
  return updateCategoryApi(id, request);
});

export const updateCategoryStatus = createAsyncThunk<
  CategoryResponse,
  { id: string; newStatus: boolean }
>('category/updateCategoryStatus', async ({ id, newStatus }) => {
  return updateCategoryStatusApi(id, newStatus);
});

export const deleteCategory = createAsyncThunk<void, { id: string }>(
  'category/deleteCategory',
  async ({ id }) => {
    return deleteCategoryApi(id);
  },
);

interface CategoryState {
  categories: CategoryResponse[];
  isLoading: boolean;
  isUpdating: boolean;
  isDeleting: boolean;
  isCreating: boolean;
  error: string | null;
}

const initialState: CategoryState = {
  categories: [],
  isLoading: false,
  isCreating: false,
  isUpdating: false,
  isDeleting: false,
  error: null,
};

const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // get Categories
      .addCase(fetchCategories.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
        state.isLoading = false;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? 'Failed to get categories';
      })
      // update Category
      .addCase(updateCategory.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.categories = state.categories.map((category) =>
          category.id === action.payload.id ? action.payload : category,
        );
      })
      .addCase(updateCategory.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.error.message ?? 'Failed to update category';
      })
      // Delete Category
      .addCase(deleteCategory.pending, (state) => {
        state.error = null;
        state.isDeleting = true;
      })
      .addCase(deleteCategory.fulfilled, (state) => {
        state.isDeleting = false;
      })
      .addCase(deleteCategory.rejected, (state, action) => {
        state.error = action.error.message ?? 'Failed to delete Category';
        state.isDeleting = false;
      })
      // Delete Category
      .addCase(createCategory.pending, (state) => {
        state.error = null;
        state.isCreating = true;
      })
      .addCase(createCategory.fulfilled, (state) => {
        state.isCreating = false;
      })
      .addCase(createCategory.rejected, (state, action) => {
        state.error = action.error.message ?? 'Failed to create Category';
        state.isCreating = false;
      });
  },
});

export default categorySlice.reducer;
