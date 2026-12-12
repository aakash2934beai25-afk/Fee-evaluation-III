import { memo } from 'react';

export const Toast = memo(({ message, onClose }) => {
  if (!message) return null;
  return (
    <div className="toast-notification" role="status">
      <span>{message}</span>
      <button aria-label="Dismiss notification" onClick={onClose} className="toast-close">✕</button>
    </div>
  );
});