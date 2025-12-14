import React, { useCallback, useRef, useState } from "react";

function CheckUseCallBack() {
  const [count, setCount] = useState(0);
  const prevFnRef = useRef(null);

  //without callback assign new memory with callback maintain exisiting memory
  const handleClick = useCallback(() => {
    console.log("Button clicked");
  }, []);

  if (prevFnRef.current === handleClick) {
    console.log("Same function reused");
  } else {
    console.log("New function created");
  }

  prevFnRef.current = handleClick; //this target to the memory

  return (
    <>
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Re-render Parent</button>
      <button onClick={handleClick}>Run Function</button>
    </>
  );
}

export default CheckUseCallBack;
