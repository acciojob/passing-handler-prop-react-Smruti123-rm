import React, { useState } from 'react';
import '../styles/Child.css';

const Selection = ({ applyColor }) => {
  const [selectionStyle, updateSelectionStyle] = useState({
    background: ''
  });

  const handleClick = () => {
    applyColor(updateSelectionStyle);
  };

  return (
    <div
      className="fix-box"
      style={selectionStyle}
      onClick={handleClick}
    ></div>
  );
};

export default Selection;

