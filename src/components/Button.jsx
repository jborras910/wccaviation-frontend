import React from "react";

const Button = ({ label, type = "button", cl }) => {
  return (
    <button type={type} className={cl}>
      {label}
    </button>
  );
};

export default Button;
