import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ComparisonSlider({ beforeUrl, afterUrl, beforeSizeText, afterSizeText }) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 to 100)
  const isDragging = useRef(false);
  const containerRef = useRef(null);

  const handleStart = (e) => {
    isDragging.current = true;
    handleMove(e);
  };

  const handleMove = (e) => {
    if (!isDragging.current || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    let position = ((clientX - rect.left) / rect.width) * 100;

    if (position < 0) position = 0;
    if (position > 100) position = 100;

    setSliderPosition(position);
  };

  const handleEnd = () => {
    isDragging.current = false;
  };

  useEffect(() => {
    const handleGlobalMove = (e) => handleMove(e);
    const handleGlobalEnd = () => handleEnd();

    window.addEventListener('mousemove', handleGlobalMove);
    window.addEventListener('mouseup', handleGlobalEnd);
    window.addEventListener('touchmove', handleGlobalMove);
    window.addEventListener('touchend', handleGlobalEnd);

    return () => {
      window.removeEventListener('mousemove', handleGlobalMove);
      window.removeEventListener('mouseup', handleGlobalEnd);
      window.removeEventListener('touchmove', handleGlobalMove);
      window.removeEventListener('touchend', handleGlobalEnd);
    };
  }, []);

  // When either URL changes, reset slider to center
  useEffect(() => {
    setSliderPosition(50);
  }, [beforeUrl, afterUrl]);

  return (
    <div 
      className="slider-container" 
      ref={containerRef}
      onMouseDown={handleStart}
      onTouchStart={handleStart}
    >
      {/* Before Image (Left Layer) */}
      <div className="slider-before-layer">
        <img src={beforeUrl} alt="Original" className="slider-img" />
        <span className="slider-label before">Original ({beforeSizeText})</span>
      </div>

      {/* After Image (Right Layer) */}
      <div 
        className="slider-after-layer"
        style={{ clipPath: `polygon(${sliderPosition}% 0, 100% 0, 100% 100%, ${sliderPosition}% 100%)` }}
      >
        <img src={afterUrl} alt="Compressed" className="slider-img" />
        <span className="slider-label after">Compressed ({afterSizeText})</span>
      </div>

      {/* Center Drag Divider */}
      <div 
        className="slider-divider-handle"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="slider-circle">
          <ChevronLeft size={16} style={{ marginRight: '-2px' }} />
          <ChevronRight size={16} style={{ marginLeft: '-2px' }} />
        </div>
      </div>
    </div>
  );
}
