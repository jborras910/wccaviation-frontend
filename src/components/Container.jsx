import React from "react";

const Container = ({ label, cl, children }) => {
  return <div className={cl}>{children}</div>;
};

export default Container;
