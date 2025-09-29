import React from 'react'
import { ADD_TO_CART } from './CartAction'
const initial={
    item:[]
}
const CartReducer = (state=initial,action) => {
 switch(action.type){
    case ADD_TO_CART:
        return{
            ...state,Item:[...state.item,action.payload]
        }
    default:
            return state;
 }
}

export default CartReducer
