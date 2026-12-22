import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { CategoryResponse, CreateCategoryRequest } from './category.type';
import {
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
  error: string | null;
}

const initialState: CategoryState = {
  categories: [],
  isLoading: false,
  isUpdating: false,
  error: null,
  isDeleting: false,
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
      });
  },
});

export default categorySlice.reducer;
