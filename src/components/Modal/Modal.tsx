import React, { useEffect } from 'react';
import './Modal.scss';

type Props = {
  open: boolean;
  title?: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
  width?: number | string;
};

const Modal: React.FC<Props> = ({ open, title, onClose, children, footer, width = 720 }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="app-modal" role="dialog" aria-modal="true" aria-label={title || 'Modal'}>
      <div className="app-modal__backdrop" onClick={onClose} />
      <div className="app-modal__dialog" style={{ width }}>
        <div className="app-modal__header">
          <div className="app-modal__title">{title}</div>
          <button type="button" className="app-modal__close" onClick={onClose} aria-label="Close">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <div className="app-modal__body">{children}</div>
        {footer ? <div className="app-modal__footer">{footer}</div> : null}
      </div>
    </div>
  );
};

export default Modal;
