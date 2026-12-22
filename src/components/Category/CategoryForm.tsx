import { useForm } from 'react-hook-form';
import type {
  CategoryResponse,
  CreateCategoryRequest,
} from '../../features/category/category.type';
import { useEffect } from 'react';

interface CategoryFormProps {
  category: CategoryResponse | null;
  isSubmitting: boolean;
  onSubmit: (category: CreateCategoryRequest) => void;
  onCancel: () => void;
}
export default function CategoryForm({
  category,
  isSubmitting,
  onCancel,
  onSubmit,
}: CategoryFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateCategoryRequest>({
    defaultValues: {
      name: '',
      description: '',
    },
  });

  useEffect(() => {
    reset({
      name: category?.name ?? '',
      description: category?.description ?? '',
    });
  }, [reset, category]);

  return (
    <form className="modal-form" onSubmit={handleSubmit(onSubmit)}>
      <label className="modal-field" htmlFor="category-name">
        <span>Name</span>
        <input
          id="category-name"
          {...register('name', {
            required: 'name is required',
          })}
          placeholder="eg. Work"
        />
        {errors.name && (
          <span className="modal-field-error">{errors.name.message}</span>
        )}
      </label>
      <label className="modal-field" htmlFor="category-description">
        <span>Description</span>
        <textarea
          id="category-description"
          rows={4}
          {...register('description', { required: 'Description is required' })}
          placeholder="What is this category for?"
        />
        {errors.description && (
          <span className="modal-field-error">
            {errors.description.message}
          </span>
        )}
      </label>
      <div className="modal-actions">
        <button
          type="button"
          className="modal-button"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="modal-button primary"
          disabled={isSubmitting}
        >
          {isSubmitting
            ? 'Saving'
            : category
              ? 'Save Changes'
              : 'Create Category'}
        </button>
      </div>
    </form>
  );
}
