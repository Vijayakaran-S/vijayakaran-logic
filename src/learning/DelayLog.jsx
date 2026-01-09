import React, { useEffect, useState } from "react";
import HocFunction from "./HocFunction";

const DelayLog = (props) => {
  const [data, setData] = useState(0);
  console.log(props, "ppp");
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev < 10) {
          return prev + 1;
        } else {
          clearInterval(timer); // stop at 10
          return prev;
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (data < 11) {
      handleLog();
    }
  }, [data]);
  const handleLog = () => {};

  return <div>hello {count}</div>;
};

export default DelayLog;
