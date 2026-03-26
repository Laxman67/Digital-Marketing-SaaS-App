import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const AnimatedPage = ({ children }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationClass, setAnimationClass] = useState('');
  const location = useLocation();

  useEffect(() => {
    // Trigger animation on route change
    setIsAnimating(true);
    setAnimationClass('page-enter');
    
    // Start enter animation
    const enterTimer = setTimeout(() => {
      setAnimationClass('page-enter-active');
    }, 10);

    // Clean up animation classes
    const cleanupTimer = setTimeout(() => {
      setAnimationClass('');
      setIsAnimating(false);
    }, 510);

    return () => {
      clearTimeout(enterTimer);
      clearTimeout(cleanupTimer);
    };
  }, [location.pathname]);

  return (
    <div className={`w-full h-full ${animationClass}`}>
      {children}
    </div>
  );
};

export default AnimatedPage;
