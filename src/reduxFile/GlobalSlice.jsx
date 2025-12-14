import { createSlice } from "@reduxjs/toolkit";

let initialData={sample:""};

export const GlobalSlice=createSlice({
name:"userDetailSlice",
initialState:initialData,
reducers:{
    AddFunction(state,action){       
     return state=action.payload;
    }
}
})
export const {AddFunction}=GlobalSlice.actions;