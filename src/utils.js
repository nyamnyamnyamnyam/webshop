import axios from "axios";

const baseUrl='http://localhost:8000/'

export const getCategories=async ()=>{
    try {
        const resp=await axios.get(baseUrl+'categories')
        return resp.data
        
    } catch (error) {
        console.log(error);
        
    }
}
export const getProducts=async (categId)=>{
    try {
        const url=categId ? baseUrl+`products/${categId}` :  baseUrl+`products`
        const resp=await axios.get(url)
        return resp.data
        
    } catch (error) {
        console.log(error);
        
    }
}

export const searchProducts = async (searchTerms) => {
    const term = searchTerms.trim()
    if (!term) return []
    const resp = await axios.get(baseUrl + `products/search/${encodeURIComponent(term)}`)
    return resp.data
}

export const getCart = async () => {
    try {
        const resp = await axios.get(baseUrl + 'cart')
        return resp.data
    } catch (error) {
        console.log(error);
        
    }
}
export const addToCart = async (prodId, qty = 1) => {
    try {
        const resp = await axios.post(baseUrl + 'cart', { prodId, qty })
        return resp.data
    } catch (error) {
        console.log(error);
        throw error
    }
}

// mennyiség módosítása (+1 / -1), 0-ra csökkentve a backend törli a tételt
export const updateCartQty = async (prodId, qty) => {
    try {
        const resp = await axios.patch(baseUrl + `cart/${prodId}`, { qty })
        return resp.data
    } catch (error) {
        console.log(error);
        throw error
    }
}

export const removeFromCart = async (prodId) => {
    try {
        const resp = await axios.delete(baseUrl + `cart/${prodId}`)
        return resp.data
    } catch (error) {
        console.log(error);
        throw error
    }
}

export const clearCart = async () => {
    try {
        const resp = await axios.delete(baseUrl + 'cart')
        return resp.data
    } catch (error) {
        console.log(error);
    }
}
