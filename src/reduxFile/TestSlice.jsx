import { createSlice } from "@reduxjs/toolkit";

let init="hhh";

export const TestSlice=createSlice({
    name:"TestRedux",
    initialState:init,
    reducers:{
    AddData(state,action){
        state=action.payload;
    }
    }
});
export const {AddData}=TestSlice.actions;