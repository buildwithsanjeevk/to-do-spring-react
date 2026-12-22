import { toast } from 'sonner';
import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import {
  createCategory,
  deleteCategory,
  fetchCategories,
  updateCategory,
  updateCategoryStatus,
} from '../features/category/categorySlice';
import CategoryCard from '../components/Category/CategoryCard';
import type {
  CategoryResponse,
  CreateCategoryRequest,
} from '../features/category/category.type';
import './Categories.css';
import Modal from '../components/Modal/Modal';
import CategoryForm from '../components/Category/CategoryForm';
import ConfirmModal from '../components/Modal/ConfirmModal';

function Categories() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryResponse | null>(null);

  const [categoryForStatusChange, setCategoryForStatusChange] =
    useState<CategoryResponse | null>(null);

  const [categoryToBeDeleted, setCategoryToBeDeleted] =
    useState<CategoryResponse | null>(null);

  const [showCreateForm, setShowCreateForm] = useState<boolean>(false);

  const { categories, isUpdating, isDeleting, isCreating } = useAppSelector(
    (state) => state.category,
  );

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

  const closeCreateModal = () => {
    setShowCreateForm(false);
  };

  const onCategorySubmit = async (values: CreateCategoryRequest) => {
    if (showCreateForm) {
      try {
        await dispatch(
          createCategory({
            request: { name: values.name, description: values.description },
          }),
        ).unwrap();
        toast.success(`Category "${values.name}" created`);
        closeCreateModal();
        try {
          await dispatch(fetchCategories()).unwrap();
        } catch {
          toast.error(`Category created but failed to fetch all categories`);
        }
      } catch {
        toast.error("Couldn't create the category", {
          toasterId: 'modal',
        });
      }

      return;
    }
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
      toast.error("Couldn't update the category", {
        toasterId: 'modal',
      });
    }
  };

  const onToggleStatus = async (id: string) => {
    const category = categories.find((category) => category.id === id);
    if (!category) {
      console.error(`unable to find category with id ${id}`);
      return;
    }

    setCategoryForStatusChange(category);
  };

  const onUpdateStatusClose = () => {
    setCategoryForStatusChange(null);
  };

  const onUpdateStatusConfirm = async () => {
    if (!categoryForStatusChange) {
      return;
    }
    try {
      await dispatch(
        updateCategoryStatus({
          id: categoryForStatusChange.id,
          newStatus: !categoryForStatusChange?.active,
        }),
      ).unwrap();
      setCategoryForStatusChange(null);
      try {
        await dispatch(fetchCategories()).unwrap();
      } catch {
        toast.error('Category status updated but failed to fetch categories');
      }
    } catch {
      toast.error('Failed to update category status', {
        toasterId: 'modal',
      });
    }
  };

  const onDeleteCategory = async (id: string) => {
    const category = categories.find((category) => category.id === id);
    if (!category) {
      console.error(`unable to find category with id ${id}`);
      return;
    }

    setCategoryToBeDeleted(category);
  };

  const onDeleteModalClose = () => {
    setCategoryToBeDeleted(null);
  };

  const onDeleteConfirm = async () => {
    if (!categoryToBeDeleted) {
      return;
    }
    try {
      await dispatch(
        deleteCategory({
          id: categoryToBeDeleted.id,
        }),
      ).unwrap();
      setCategoryToBeDeleted(null);
      try {
        await dispatch(fetchCategories()).unwrap();
      } catch {
        toast.error('Category deleted but failed to fetch categories');
      }
    } catch {
      toast.error('Failed to delete category', {
        toasterId: 'modal',
      });
    }
  };

  return (
    <>
      <header className="categories-heading">
        <div>
          <p className="categories-eyebrow">Organize your workspace</p>
          <h1>Categories</h1>
          <p className="categories-heading-description">
            Group your tasks so everything is easier to find.
          </p>
        </div>
        <button
          type="button"
          className="categories-create-button"
          onClick={() => setShowCreateForm(true)}
        >
          <Plus size={18} aria-hidden="true" />
          <span>Create category</span>
        </button>
      </header>

      <section className="categories-grid" aria-label="Categories">
        {categories?.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            onEdit={onEdit}
            onDelete={onDeleteCategory}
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

      <ConfirmModal
        open={categoryForStatusChange !== null}
        title="Confirm status change"
        message={`Are you sure to change the status of ${categoryForStatusChange?.name} to ${categoryForStatusChange?.active ? 'De-Active' : 'Active'}?`}
        onClose={onUpdateStatusClose}
        onConfirm={onUpdateStatusConfirm}
        confirmLabel={categoryForStatusChange ? 'De-Active' : 'Active'}
        isLoading={isUpdating}
      />

      <ConfirmModal
        open={categoryToBeDeleted !== null}
        title="Delete Category"
        message={`Are you sure to delete category: ${categoryToBeDeleted?.name}?`}
        onClose={onDeleteModalClose}
        onConfirm={onDeleteConfirm}
        confirmLabel={'Delete'}
        isLoading={isDeleting}
      />

      <Modal
        open={showCreateForm}
        title="Create category"
        onClose={closeCreateModal}
      >
        <CategoryForm
          category={null}
          isSubmitting={isCreating}
          onSubmit={onCategorySubmit}
          onCancel={closeCreateModal}
        ></CategoryForm>
      </Modal>
    </>
  );
}

export default Categories;
