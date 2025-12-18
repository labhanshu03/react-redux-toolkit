import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/Counter/Counter.js"

export const store= configureStore({
    reducer:{
         counter : counterReducer
    },
})