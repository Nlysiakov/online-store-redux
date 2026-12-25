import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IProduct } from "../models/types";


interface ICartItem extends IProduct{
    quantity: number
}

type TCartSlice={
    cart: ICartItem[]
}

const initialState:TCartSlice={
    cart: []
}

const cartSlice=createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart(state, action: PayloadAction<IProduct & {quantity?:number}>){
            const exist=state.cart.find((i)=>i.id===action.payload.id)
            const qty=action.payload.quantity ?? 1

            if(exist){
                exist.quantity+=qty
            }else{
                state.cart.push({...action.payload, quantity: qty})
            }
        },

        removeItemCart(state, action){
            state.cart=state.cart.filter((i)=>i.id!==action.payload)
        },

        updateQuantity(state, action){
            const exist=state.cart.find((i)=>i.id===action.payload)
            if(!exist) return

            if(exist.quantity<=1){
                state.cart=state.cart.filter((i)=>i.id!==action.payload)            
            }else{
                exist.quantity-=1
            }
        }, 

        incrementQuantity(state, action){
            const exist=state.cart.find((i)=>i.id===action.payload)
            if(!exist) return
            exist.quantity+=1
        }
    }
})

export const {addToCart, removeItemCart, updateQuantity, incrementQuantity}=cartSlice.actions
export default cartSlice.reducer