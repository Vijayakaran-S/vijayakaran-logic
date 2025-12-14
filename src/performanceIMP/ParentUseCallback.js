import React, { useCallback, useRef, useState } from "react";
import ChildComponent from "./ChildComponent";

function ParentUseCallback() {
  const [count, setCount] = useState(0);
  const [count1, setCount1] = useState(0);

  //without callback assign new memory with callback maintain exisiting memory
  const  handleClick = useCallback(() => {
    console.log("Button clicked");
    setCount(count + 1)
  },[])
var a=10
  return (
    <>
      <h2>Count: {a}</h2>
      <button onClick={() => setCount(count + 1)}>parent button</button>
      <ChildComponent handleClick={handleClick} count1={count1}/>
    </>
  );
}

export default ParentUseCallback;
