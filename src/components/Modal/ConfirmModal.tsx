import Modal from './Modal';

interface ConfirmModalProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  isLoading: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function ConfirmModal({
  open,
  title,
  message,
  confirmLabel,
  isLoading = false,
  onClose,
  onConfirm,
}: ConfirmModalProps) {
  return (
    <Modal open={open} title={title} onClose={onClose}>
      <p className="modal-message">{message}</p>
      <div className="modal-actions">
        <button
          className="modal-button"
          type="button"
          onClick={onClose}
          disabled={isLoading}
        >
          Cancel
        </button>

        <button
          type="button"
          className="modal-button"
          onClick={onConfirm}
          disabled={isLoading}
        >
          {isLoading ? 'Loading ...' : confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
