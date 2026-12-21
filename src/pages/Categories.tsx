import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { fetchCategories } from '../features/category/categorySlice';
import CategoryCard from '../components/Category/CategoryCard';
import type { CategoryResponse } from '../features/category/category.type';

function Categories() {
  const { categories, isLoading } = useAppSelector((state) => state.category);

  console.log({ categories, isLoading });

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const onEdit = (category: CategoryResponse) => {
    console.log(category);
  };

  const onDelete = (id: string) => {
    console.log(`Delete category id: ${id}`);
  };

  const onToggleStatus = (id: string, newStatus: boolean) => {
    console.log(`update status for category id: ${id} and status=${newStatus}`);
  };

  return (
    <>
      {categories?.map((category) => (
        <CategoryCard
          key={category.id}
          category={category}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
        />
      ))}
    </>
  );
}

export default Categories;
