import { configureStore } from "@reduxjs/toolkit";
import { TestSlice } from "./TestSlice";

export const TestStore=configureStore({
    reducer:{
        testStoreData:TestSlice
    }
})