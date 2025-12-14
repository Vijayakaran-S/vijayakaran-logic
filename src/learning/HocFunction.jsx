import React from "react";

const HocFunction = (WrappedComponent) => {
  let data = true;
  return (props) => {
    console.log(props,"111");
    
    if (!data) {
      return <div>Not found</div>;
    }
    const newTest={...props,data:"data"}
    return <WrappedComponent {...newTest} />;
  };
};

export default HocFunction;
