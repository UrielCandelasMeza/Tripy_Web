import React from "react";

function GeneralButton({ text, type, className, onClickHandler }) {
  return (
    <button type={type} onClick={onClickHandler} className={className}>
      {text}
    </button>
  );
}

export default GeneralButton;
