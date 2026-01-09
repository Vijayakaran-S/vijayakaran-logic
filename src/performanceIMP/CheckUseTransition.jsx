import React, { useDeferredValue, useState, useTransition } from "react";

const CheckUseTransition = () => {
  const [data, setData] = useState([]);
  const [renderData, setRenderData] = useState([]);
  const [transData, SetTransData] = useTransition(null);
  const differData = useDeferredValue(renderData);
  const handleChange = (e) => {
    const { value } = e.target;
    setData(value);
    let ff = [];
    for (let i = 0; i < 10000; i++) {
      ff.push(value);
    }
    SetTransData(() => {
      setRenderData(ff);
    });
  };

  return (
    <div>
      <input value={data} onChange={handleChange}></input>
      {transData ? (
        <div>loading...</div>
      ) : (
        <div>
          {differData.map((item, index) => (
            <div key={index}>{item}</div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CheckUseTransition;
