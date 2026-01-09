import React, { useCallback, useEffect, useRef, useState } from "react";

const  ChildComponent=React.memo(({ handleClick,count1 }) =>{
    console.log("Child",count1);
    
  useEffect(() => {
  }, []);

  return (
    <>
      <button onClick={handleClick}>Child button</button>
    </>
  );
})

export default ChildComponent;
