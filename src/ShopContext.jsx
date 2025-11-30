import React, { createContext, useState } from "react";
import allProduct from './component/data'
export const ShopContext = createContext(null);
const getDefaultcart = () => {
    let cart = {};
    for (let index = 0; index < allProduct.length + 1; index++) {
        cart[index] = 0
    }
    return cart;
}

const ShopContextProvicer = (props) => {
    const [cartItem, setCartItem] = useState(getDefaultcart)

    const addToCart = (itemId) => {
        setCartItem((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
        console.log(cartItem)
    }
    const RemoveToCart = (itemId) => {
        setCartItem((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }))
    }

    const getTotalCartAmount = () =>{
            let totalAmount = 0;
            for(const item in cartItem)
            {
                if(cartItem[item]>0){
                    let itemInfo  = allProduct.find((product)=>product.id === Number(item))
                    totalAmount += itemInfo.new_price* cartItem[item];
                }
              
            }
            return totalAmount;
        }

        const getTotalCartItems = () =>{
            let totalItmes = 0;
            for(const item in cartItem)
            {
                if(cartItem[item]>0){
                    totalItmes += cartItem[item];
                }
              
            }
            return totalItmes;
        }
    const contecxValue = {getTotalCartAmount, allProduct, cartItem,addToCart,RemoveToCart ,getTotalCartItems};

    return (
        <ShopContext.Provider value={contecxValue}>

            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvicer