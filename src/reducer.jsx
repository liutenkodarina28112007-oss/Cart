import { REMOVE,INCREASE, DECREASE, CLEAR_CART, LOADING, DISPLAY_ITEMS } from "./actionsd";    
    
const reducer = (state, action) => {
    if(action.type===LOADING){
        return {...state, loading: true}; 
    }
    if(action.type===DISPLAY_ITEMS){
        return {...state, cart: new Map(action.payload.map((item)=>[item.id, item])), loading: false}; 
    }
    if(action.type===CLEAR_CART){
        return {...state, cart: new Map()}; 
    }
    if(action.type===REMOVE){
        const newCart = new Map(state.cart);
        newCart.delete(action.payload);
        return {...state, cart: newCart}; 
    }
    if(action.type===INCREASE){
        const newCart = new Map(state.cart);
        const itemId = action.payload;
        const item = newCart.get(itemId);
        const newItem = {...item, amount: item.amount + 1};
        newCart.set(itemId, newItem);
        return {...state, cart: newCart}; 
    }   
    if(action.type===DECREASE){
        const newCart = new Map(state.cart);
        const itemId = action.payload;
        const item = newCart.get(itemId);
            const newItem = {...item, amount: item.amount - 1};
        if(newItem.amount === 0){
            newCart.delete(itemId);
        }else{
            newCart.set(itemId, newItem);
        }
        return {...state, cart: newCart}; 
    }   
    throw new Error(`no matching action type :${action.type}`);
};  
export default reducer; 