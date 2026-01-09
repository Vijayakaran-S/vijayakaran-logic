import React, { useEffect, useState } from "react";

const ArrayMethod = () => {
  const [gg, setGg] = useState([]);
  const data = [1, 2, 3, 4, 5];
  useEffect(() => {
    const res = data.map((item) => item);
    const Fil = data.filter((item) => item <= 3);
    const ext = data.forEach((item) => {
      if (item === 2) {
        setGg(item);
      }
    });
  }, []);
  console.log(gg, "res");
  return <div>ArrayMethod</div>;
};

export default ArrayMethod;
