import { useState } from "react";
import GridDesign from "./GridDesign";
import { useDispatch, useSelector } from "react-redux";
import { AddFunction } from "../reduxFile/GlobalSlice";

function FormDesign() {
  const [form, setForm] = useState({});
  const [formGrid, setFormGrid] = useState([]);
  const getReduxData=useSelector((state)=>state);
  const setReduxData=useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((pre) => ({ ...pre, [name]: value }));
  };
  const handleRest = () => {
    setForm({});
  };
  const handleSubmit = () => {
    setReduxData(AddFunction("Form submit triggerred"))
    if (
      form.userFirstName &&
      form.userLastName &&
      form.userPhone &&
      form.userEmail
    ) {   
      setFormGrid((pre)=>([...pre,form]));
      setForm({});
    } else {
      alert("Please enter the all details before submit");
    }
  };
  console.log(formGrid,"formGrid");
  console.log(getReduxData,"getReduxData");
  
  return (
    <div className="defaultFormSty">
      <div className="formSty">
        <div className="formHeaderSty">
          <h2>User Form</h2>
        </div>
        <div>
          <label className="lableSty">User First Name</label>
        </div>
        <div>
          <input
            className="formInputSty"
            name="userFirstName"
            onChange={handleChange}
            value={form?.userFirstName ?? ""}
            placeholder="Please enter the user first name"
          ></input>
        </div>
        <div>
          <label className="lableSty">User Last Name </label>
        </div>
        <div>
          <input
            name="userLastName"
            onChange={handleChange}
            value={form?.userLastName ?? ""}
            className="formInputSty"
            placeholder="Please enter the user last name"
          ></input>
        </div>
        <div>
          <label className="lableSty">User Phone</label>
        </div>
        <div>
          <input
            name="userPhone"
            onChange={handleChange}
            value={form?.userPhone ?? ""}
            className="formInputSty"
            placeholder="Please enter the user phone"
          ></input>
        </div>
        <div>
          <label className="lableSty">User Email</label>
        </div>
        <div>
          <input
            name="userEmail"
            onChange={handleChange}
            value={form?.userEmail ?? ""}
            className="formInputSty"
            placeholder="Please enter the user email"
          ></input>
        </div>
        <div className="formBtnSty">
          <button className="submitBtnSty" onClick={handleSubmit}>
            Submit
          </button>
          <button className="resetBtnSty" onClick={handleRest}>
            Reset
          </button>
        </div>
      </div>
      <GridDesign sendFormGrid={formGrid} anotherData="hiii" />
    </div>
  );
}
export default FormDesign;
