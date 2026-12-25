import { combineReducers, configureStore } from "@reduxjs/toolkit";
import cartSlice from "../store/cartSlice"
import productSlice from "./productSlice"


const rootReducer=combineReducers({
    cart: cartSlice,
    product: productSlice
})

export const setupStore=()=>{
    return configureStore({
        reducer: rootReducer
    })
}

export const store=setupStore()

export type RootState=ReturnType<typeof rootReducer>
export type AppDispatch=typeof store.dispatch
