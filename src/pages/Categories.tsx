import { toast } from 'sonner';
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import {
  fetchCategories,
  updateCategory,
} from '../features/category/categorySlice';
import CategoryCard from '../components/Category/CategoryCard';
import type {
  CategoryResponse,
  CreateCategoryRequest,
} from '../features/category/category.type';
import './Categories.css';
import Modal from '../components/Modal/Modal';
import CategoryForm from '../components/Category/CategoryForm';

function Categories() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryResponse | null>(null);

  const { categories, isLoading } = useAppSelector((state) => state.category);

  console.log({ categories, isLoading });

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const onEdit = (category: CategoryResponse) => {
    setSelectedCategory(category);
  };

  const closeEditModal = () => {
    setSelectedCategory(null);
  };

  const onCategorySubmit = async (values: CreateCategoryRequest) => {
    if (!selectedCategory) return;

    console.log(`Update Category:`, selectedCategory?.id, values);
    try {
      await dispatch(
        updateCategory({
          id: selectedCategory?.id,
          request: { name: values.name, description: values.description },
        }),
      ).unwrap();
      toast.success('Category Updated');
      closeEditModal();
    } catch {
      toast.error("Couldn't update the category");
    }
  };

  const onDelete = (id: string) => {
    console.log(`Delete category id: ${id}`);
  };

  const onToggleStatus = (id: string, newStatus: boolean) => {
    console.log(`update status for category id: ${id} and status=${newStatus}`);
  };

  return (
    <>
      <section className="categories-grid" aria-label="Categories">
        {categories?.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            onEdit={onEdit}
            onDelete={onDelete}
            onToggleStatus={onToggleStatus}
          />
        ))}
      </section>

      <Modal
        open={selectedCategory !== null}
        title={
          selectedCategory ? `Edit ${selectedCategory?.name}` : 'Edit category'
        }
        onClose={closeEditModal}
      >
        {selectedCategory && (
          <CategoryForm
            category={selectedCategory}
            isSubmitting={false}
            onSubmit={onCategorySubmit}
            onCancel={closeEditModal}
          ></CategoryForm>
        )}
      </Modal>
    </>
  );
}

export default Categories;
