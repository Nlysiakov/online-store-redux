import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { IProduct } from "../models/types";
const API = import.meta.env.VITE_API_URL;

type TProductSlice={
    products: IProduct[],
    loading: boolean,
    error: string | null
}

const initialState:TProductSlice={
    products: [],
    loading: false,
    error: null
}

export const fetchProducts=createAsyncThunk(
    "products/fetchProducts",
    async()=>{
        const res=await fetch(API)
        if(!res.ok) throw new Error(`HTTP ${res.status}`)
        return (await res.json()) as IProduct[]
    }
)

const productSlice=createSlice({
    name: "product",
    initialState,
    reducers: {},
    extraReducers: (builder)=>{
        builder
        .addCase(fetchProducts.pending, (state)=>{
            state.loading=true
            state.error=null
        })
        .addCase(fetchProducts.fulfilled, (state, action)=>{
            state.products=action.payload
            state.loading=false
            state.error=null
        })
        .addCase(fetchProducts.rejected, (state, action)=>{
            state.error=action.error.message ?? "Unknown error"
            state.loading=false
        })
    }
})
export default productSlice.reducer

