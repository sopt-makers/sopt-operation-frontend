import { Dialog } from '@sopt-mds/ui';
import { MouseEvent, ReactNode } from 'react';

interface Props {
  isOpen: boolean;
  title: ReactNode;
  description?: ReactNode;
  cancelText?: string;
  confirmText: string;
  variant?: 'primary' | 'danger';
  isLoading?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

function ConfirmModal(props: Props) {
  const {
    isOpen,
    title,
    description,
    cancelText,
    confirmText,
    variant = 'primary',
    isLoading = false,
    onConfirm,
    onClose,
  } = props;

  const handleConfirm = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (isLoading) return;
    onConfirm();
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => !open && onClose()}
      device="pc">
      <Dialog.Title>{title}</Dialog.Title>
      {description && <Dialog.Description>{description}</Dialog.Description>}
      <Dialog.Actions>
        {cancelText && (
          <Dialog.Cancel disabled={isLoading}>{cancelText}</Dialog.Cancel>
        )}
        <Dialog.Action
          variant={variant}
          disabled={isLoading}
          onClick={handleConfirm}>
          {confirmText}
        </Dialog.Action>
      </Dialog.Actions>
    </Dialog>
  );
}

export default ConfirmModal;
