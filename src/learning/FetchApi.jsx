import React, { useEffect, useState } from "react";

const FetchApi = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    const url = "https://jsonplaceholder.typicode.com/posts";
    fetch(url)
      .then((res) => res.json())
      .then((whateverUWant) => setData(whateverUWant))
      .catch((err) => console.log(err,"eeeeee"));
  }, []);
  console.log(data, "Res");

  return (
    <div>
      <table>
        <tr>
          <th>id</th>
          <th>body</th>
          <th>title</th>
        </tr>
        {data.map((item) => (
          <tr>
            <td>{item?.id}</td>
            <td>{item?.body}</td>
            <td>{item?.title}</td>
         </tr>
        ))}
      </table>
    </div>
  );
};

export default FetchApi;
