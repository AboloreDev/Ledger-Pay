import { combineReducers } from "@reduxjs/toolkit";
import globalReducer from "./slice/globalSlice";
import overviewReducer from "./slice/overviewSlice";
import { baseApi } from "./api/baseApi";

export const rootReducer = combineReducers({
    global: globalReducer,
    overview: overviewReducer,

    // baseApi
  [baseApi.reducerPath]: baseApi.reducer,
})
