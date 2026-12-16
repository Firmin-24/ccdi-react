// Full-screen photo viewer. Click anywhere or press Escape to close.
import { useEffect } from 'react';

export default function Lightbox({ src, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  if (!src) return null;
  return <div className="lb" onClick={onClose} role="dialog" aria-label="Photo agrandie"><img src={src} alt="" /></div>;
}
