import { configureStore } from "@reduxjs/toolkit";
import cartReducers from "./CartSlice"
//create redux store
const store = configureStore({
    //combines all reducers inside the store
    reducer: {
        cart: cartReducers
    }
});
//exported stores
export default store;