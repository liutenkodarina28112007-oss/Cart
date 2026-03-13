import {useContext, useReducer, useEffect, createContext    } from "react";
import  reducer from "./reducer";
import { REMOVE,INCREASE, DECREASE, CLEAR_CART, LOADING, DISPLAY_ITEMS } from "./actionsd";         
import cartItems from "./data"; 
import { getTotals } from "./util"; 
import { getAmount } from "./util";  
 const url = 'https://www.course-api.com/react-useReducer-cart-project';
const AppContext = createContext();



const initialState = {
    cart: new Map(),
    loading: false,
   
}; 

export const AppProvider = ({children}) => {

    const [state, dispatch] = useReducer(reducer, initialState);

    const {total, amount} = getTotals(state.cart);   


    const clearCart =()=>{
        dispatch({type: CLEAR_CART});   
    }

    const removeCart = (id)=>{
        dispatch({type: REMOVE, payload: id});
    }   
    const increaseAmount = (id)=>{
        dispatch({type: INCREASE, payload: id});
    }   
    const decreaseAmount = (id)=>{
        dispatch({type: DECREASE, payload: id});
    }   
    const fetchData = async () => {
        dispatch({type: LOADING});
        const response = await fetch(url);
        const cart = await response.json();
        dispatch({type: DISPLAY_ITEMS, payload: cart});
    }   
    useEffect(() => {
        fetchData();
    }, []); 
    return (
        <AppContext.Provider value={{...state, clearCart, removeCart, increaseAmount, decreaseAmount, total, amount }}>
            {children}
        </AppContext.Provider>
    );

   
};



export const useGlobalContext = () => {
    return useContext(AppContext);
};  