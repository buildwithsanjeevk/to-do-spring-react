import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { CategoryResponse, CreateCategoryRequest } from './category.type';
import {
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

interface CategoryState {
  categories: CategoryResponse[];
  isLoading: boolean;
  isUpdating: boolean;
  error: string | null;
}

const initialState: CategoryState = {
  categories: [],
  isLoading: false,
  isUpdating: false,
  error: null,
};

const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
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
      .addCase(updateCategoryStatus.pending, (state) => {
        state.error = null;
        state.isUpdating = true;
      })
      .addCase(updateCategoryStatus.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.categories.map((category) =>
          category.id === action.payload.id ? action.payload : category,
        );
      })
      .addCase(updateCategoryStatus.rejected, (state, action) => {
        state.error = action.error.message ?? 'Failed to update status';
      });
  },
});

export default categorySlice.reducer;
