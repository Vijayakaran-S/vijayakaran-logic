import React, { useEffect, useState } from "react";

const FlatArray = () => {
  const [arr, setArr] = useState([]);
  const mixArray = [
    2,
    398,
    5,
    65,
    7,
    7,
    [4, 78, 67, 67, 6, [78, 565, 6, 77, 6, 6]],
  ];
  function handleArray(data) {
    data.forEach((item) => {
      if (Array.isArray(item)) {
        handleArray(item);
      } else {
        setArr((pre) => [...pre, item]);
      }
    });
  }
  useEffect(() => {
    handleArray(mixArray);
  }, []);
  return <div>{arr.join(",")}</div>;
};

export default FlatArray;
