import React from 'react';
import { imgButton, imgButton1, imgButton2, imgButton3 } from './svg-assets';
import './switch.scss';

const Switch = ({ pressed = false, size = "sm", theme = "Dark", state = "Default" }) => {
  // Helper function to get class names based on props
  const getClasses = () => {
    const baseClasses = 'switch';
    const sizeClass = size === 'md' ? 'switch--md' : 'switch--sm';
    const themeClass = theme === 'Light' ? 'switch--light' : 'switch--dark';
    const stateClass = `switch--${state.toLowerCase()}`;
    const pressedClass = pressed ? 'switch--pressed' : 'switch--unpressed';
    
    return `${baseClasses} ${sizeClass} ${themeClass} ${stateClass} ${pressedClass}`;
  };

  // Determine which image to use
  const getImage = () => {
    if (state === 'Disabled') {
      return size === 'md' ? imgButton2 : imgButton3;
    }
    return size === 'md' ? imgButton : imgButton1;
  };

  const classes = getClasses();
  const imageSrc = getImage();

  return (
    <div className={classes}>
      <div className="switch__button">
        <div className="switch__button-inner">
          <img alt="" className="switch__icon" src={imageSrc} />
        </div>
      </div>
    </div>
  );
};

export default Switch;

