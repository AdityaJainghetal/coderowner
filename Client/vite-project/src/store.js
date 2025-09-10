import { configureStore } from "@reduxjs/toolkit";
import configurationReducer from "./pages/redux/configurationSlice.js";
import updateRemarkReducer from "./pages/redux/updateConfiguration.js";
import configReducer from "./pages/redux/fetchConfigSlice.js";
export const store = configureStore({
  reducer: {
    configurations: configurationReducer,
    updateRemark: updateRemarkReducer,
           config: configReducer,
  },
});
