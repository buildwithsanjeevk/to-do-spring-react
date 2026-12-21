import { Pencil, Power, Trash } from 'lucide-react';
import type { CategoryResponse } from '../../features/category/category.type';
import './CategoryCard.css';

interface CategoryCardProps {
  category: CategoryResponse;
  onEdit: (category: CategoryResponse) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string, newStatus: boolean) => void;
}

export default function CategoryCard({
  category,
  onEdit,
  onDelete,
  onToggleStatus,
}: CategoryCardProps) {
  const { name, description, active, createdAt, updatedAt } = category;

  const createdAtTime = new Date(createdAt).toLocaleDateString();
  const updatedAtTime = new Date(updatedAt).toLocaleDateString();

  return (
    <article className="category-card">
      <header className="category-card-header">
        <div className="category-card-title">
          <div className="category-icon">{name.charAt(0).toUpperCase()}</div>

          <div>
            <h2>{name}</h2>
            <span className="category-subtitle">Category</span>
          </div>
        </div>

        <span className={`category-status ${active ? 'active' : 'inactive'}`}>
          <span className="status-dot" />
          {active ? 'Active' : 'Inactive'}
        </span>
      </header>

      <p className="category-description">
        {description || 'No description available.'}
      </p>

      <div className="category-card-divider" />

      <dl className="category-metadata">
        <div className="metadata-item">
          <dt>Created At</dt>
          <dd>
            <time dateTime={createdAt}>{createdAtTime}</time>
          </dd>
        </div>

        <div className="metadata-item">
          <dt>Last Updated</dt>
          <dd>
            <time dateTime={updatedAt}>{updatedAtTime}</time>
          </dd>
        </div>
      </dl>
      <div className="category-actions">
        <button
          type="button"
          title={`Edit ${name}`}
          onClick={() => onEdit(category)}
        >
          <Pencil size={16} />
        </button>
        <button
          type="button"
          title={`Delete ${name}`}
          onClick={() => onDelete(category.id)}
        >
          <Trash size={16} />
        </button>
        <button
          type="button"
          title={`${category.active} ? De-Activate : Activate`}
          onClick={() => onToggleStatus(category.id, !category.active)}
        >
          <Power size={16} />
        </button>
      </div>
    </article>
  );
}
