import React from "react";

function GeneralInput({
  dataType,
  placeholder,
  hookFormFunc,
  name,
  onChangeHandler,
  className,
}) {
  return (
    <input
      type={dataType}
      {...hookFormFunc(name, { required: true })}
      placeholder={placeholder}
      onChange={onChangeHandler}
      className={className}
    />
  );
}

export default GeneralInput;
