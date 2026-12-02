import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'
import { getCart } from '../utils'
import { useEffect } from 'react'

export const CartContext = createContext()

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([])

    const refreshCart = async () => {
      const data = await getCart()
      setCart(data || [])
    }

    useEffect(() => {
      refreshCart();
    }, [])
    

    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0)
    

    return (
        <CartContext.Provider value={{cart, setCart, cartCount, refreshCart}}>
            {children}
        </CartContext.Provider>
    )
}
