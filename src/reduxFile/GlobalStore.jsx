import { configureStore } from "@reduxjs/toolkit";
import { GlobalSlice } from "./GlobalSlice";

export const GlobalStore=configureStore({
    reducer:{
        userDetails:GlobalSlice.reducer
    }
})