import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

function FilterList() {
  const [data, setData] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [form, setForm] = useState({});
  const getData=useSelector((state)=>state.testStoreData);
  useEffect(() => {
    const url = "https://fakestoreapi.com/products";
    fetch(url)
      .then((res) => res.json())
      .then((resData) => setData(resData));
  }, []);
  const handleSearch = () => {
    const filteredRecord = data.filter((item, index) => {
      return item?.title?.toLowerCase().split(" ").includes(form?.userSearchField.toLowerCase());
    });
    setFilterData(filteredRecord);
  };
  const handleChange =(e) => {
    const { name, value } = e.target;
    setForm((pre) => ({ ...pre, [name]: value }));
  };
  console.log(getData,"getData");
  
  return (
    <>
      <div>
        <div>
          <input name="userSearchField" onChange={handleChange} type="text" />
          <button onClick={handleSearch}>Search</button>
        </div>
        <div>
          {filterData.map((item, index) => (
            <>
              <div >
                <li>
                  {item?.id} {item?.title}
                </li>
              </div>
            </>
          ))}
        </div>
        <div >
          {/*  */}
          <table>
            <th>
                Id
            </th>
            <th>
                Title
            </th>
            {data.map((item, index) => (
           <tr>
            <td>
                {item?.id}
            </td>
            <td>
                 {item?.title}
            </td>
           </tr>
          ))}
          </table>
        </div>
      </div>
    </>
  );
}
export default FilterList;
