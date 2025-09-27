import { useCallback, useEffect, useState } from 'react';

interface useMobileSwipeProps {
  onSwipe?: (swipeDirection: 'left' | 'right' | 'up' | 'down') => void;
}

const useMobileSwipe = ({ onSwipe = () => {} }: Partial<useMobileSwipeProps> = {}) => {
  const [startX, setStartX] = useState(0);
  const [startY, setStartY] = useState(0);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    setStartX(e.touches[0].clientX);
    setStartY(e.touches[0].clientY);
  }, []);

  const handleTouchEnd = useCallback(
    (e: TouchEvent) => {
      const endX = e.changedTouches[0].clientX;
      const endY = e.changedTouches[0].clientY;
      const deltaX = endX - startX;
      const deltaY = endY - startY;

      const absX = Math.abs(deltaX);
      const absY = Math.abs(deltaY);

      if (absX > absY && absX >= 1) {
        if (deltaX > 0) {
          onSwipe('right');
        } else {
          onSwipe('left');
        }
      } else if (absY >= 1) {
        if (deltaY > 0) {
          onSwipe('down');
        } else {
          onSwipe('up');
        }
      }
    },
    [startX, startY, onSwipe]
  );

  useEffect(() => {
    document.addEventListener('touchstart', handleTouchStart, { passive: false });
    document.addEventListener('touchend', handleTouchEnd, { passive: false });

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [handleTouchStart, handleTouchEnd]);
};

export default useMobileSwipe;
