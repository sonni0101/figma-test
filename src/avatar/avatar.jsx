import React from 'react';
import { img, img1 } from './svg-assets';
import './avatar.scss';

const Avatar = ({ 
  placeholder = false, 
  text = false, 
  size = "md",
  imageUrl,
  textContent = "OR"
}) => {
  // Determine size values
  const sizeValue = size === "lg" ? 160 : 96;
  const fontSize = size === "lg" ? 60 : 36;
  const lineHeight = size === "lg" ? 72 : 44;
  const letterSpacing = size === "lg" ? -1.2 : -0.72;

  // Get classes
  const getClasses = () => {
    const baseClasses = 'avatar';
    const sizeClass = size === 'lg' ? 'avatar--lg' : 'avatar--md';
    const placeholderClass = placeholder ? 'avatar--placeholder' : '';
    
    return `${baseClasses} ${sizeClass} ${placeholderClass}`.trim();
  };

  // Get icon source based on size
  const getIconSrc = () => {
    return size === 'lg' ? img : img1;
  };

  // Default image URL (fallback)
  const defaultImageUrl = imageUrl || 'http://localhost:3845/assets/67da9fddd372b1b5b44ffef41eed6ceb810ddf8a.png';

  const classes = getClasses();

  // Render with image
  if (!placeholder && !text) {
    return (
      <div className={classes} style={{ width: `${sizeValue}px`, height: `${sizeValue}px` }}>
        <img 
          alt="" 
          className="avatar__image" 
          src={defaultImageUrl}
        />
      </div>
    );
  }

  // Render with placeholder icon
  if (placeholder && !text) {
    return (
      <div className={classes} style={{ width: `${sizeValue}px`, height: `${sizeValue}px` }}>
        <div className="avatar__inner">
          <div className="avatar__icon-container">
            <div className="avatar__icon-wrapper">
              <div className="avatar__icon-wrapper-inner">
                <img alt="" className="avatar__icon" src={getIconSrc()} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render with text
  if (placeholder && text) {
    return (
      <div className={classes} style={{ width: `${sizeValue}px`, height: `${sizeValue}px` }}>
        <div className="avatar__inner">
          <p 
            className="avatar__text"
            style={{
              fontSize: `${fontSize}px`,
              lineHeight: `${lineHeight}px`,
              letterSpacing: `${letterSpacing}px`
            }}
          >
            {textContent}
          </p>
        </div>
      </div>
    );
  }

  // Default fallback
  return (
    <div className={classes} style={{ width: `${sizeValue}px`, height: `${sizeValue}px` }}>
      <img 
        alt="" 
        className="avatar__image" 
        src={defaultImageUrl}
      />
    </div>
  );
};

export default Avatar;

