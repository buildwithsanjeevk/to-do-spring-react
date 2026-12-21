import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { CategoryResponse } from './category.type';
import { getCategories } from './categoryService';

export const fetchCategories = createAsyncThunk<Array<CategoryResponse>, void>(
  'category/fetchCategory',
  async () => {
    return getCategories();
  },
);

interface CategoryState {
  categories: CategoryResponse[];
  isLoading: boolean;
  error: string | null;
}

const initialState: CategoryState = {
  categories: [],
  isLoading: false,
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
      });
  },
});

export default categorySlice.reducer;
