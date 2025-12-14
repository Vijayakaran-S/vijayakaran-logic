import { useEffect, useState } from "react";

function BasicComponent(){
    const[data,setData]=useState();
    const[dataFetch,setDataFetch]=useState();
    const [form,setForm]=useState(
        {
    userName:"",
    userPhone:"",
    }
    );
    useEffect(()=>{
        const res={name:"vijay",id:1};
        setDataFetch(res);
    },[])

    const handleClick=()=>{
        setData("Submit button triggered");
    }
    const handlebtnClick=()=>{
        setData("Change button triggered")
    }
    const handleCall=()=>{
        alert("check")
    }
 const handleOnChange=(e)=>{
    const name=e.target.name;
    const value=e.target.value;
    if(name==="userName"){
       setForm((pre)=>({...pre,userName:value}))
    }
//(pre)=>({...pre,userName:""})


    else if(name==="userPhone"){
        setForm((pre)=>({...pre,userPhone:value}))
    }
 }
 const handleReset=()=>{
     setForm(
            {
             userName:""
        })
 }
return(
    <>
    <h1>Hello Pavi</h1>
    <input name="userName" onChange={handleOnChange} value={form.userName} placeholder="UserName"/>
    <input name="userPhone" onChange={handleOnChange} value={form.userPhone} placeholder="UserPhone"/>
    <button onClick={handleClick}>Submit</button>
    <button onClick={handlebtnClick}>Change</button>
    <button onClick={handleReset}>Reset</button>
   <h1>{data}</h1>
<div>
    <label>User Name  :</label>
    {dataFetch?.name}
    {form.userName}
</div>
{JSON.stringify(form)}
    </>
)
}
export default BasicComponent;

