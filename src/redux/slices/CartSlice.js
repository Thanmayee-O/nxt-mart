import { createSlice } from "@reduxjs/toolkit"


let storage = localStorage.getItem("item")
let parsedStorage = storage ? JSON.parse(storage) : [];
let amount = localStorage.getItem("amount")
let parsedAmount = amount ? parseFloat(amount) : 0;

const cartSlice = createSlice({
    name:"cartSlice",
    initialState:{
        cartProducts: parsedStorage,
        cartQuantity: 0,
        totalAmount:parsedAmount
    },
    reducers:{
        addItem:(state, actions)=>{
            const addProduct = actions.payload;
            const checkPro = state.cartProducts.find((each)=>each.id === addProduct.id)
            
            if (!checkPro){
                const product = {...addProduct, quantity:1}
                state.cartProducts.push(product)
            }
            else{
                checkPro.quantity++
            }
            state.cartQuantity++
             localStorage.setItem("item" , JSON.stringify(state.cartProducts))
             
        },
        deleteItem:(state, actions)=>{
            const delItem = actions.payload
            const checkProductInd = state.cartProducts.findIndex((each)=>each.id === delItem.id)

            if (checkProductInd === -1){
                alert("Not available")
            }
            else{
                if (state.cartProducts[checkProductInd].quantity===1){
                    state.cartProducts.splice(checkProductInd,1)
                }
                else{
                    state.cartProducts[checkProductInd].quantity--
                }
            }
            state.cartQuantity--;
            localStorage.setItem("item" , JSON.stringify(state.cartProducts))
            
        },
        amount:(state)=>{
            let ta=0;
            
            for (let i=0; i<state.cartProducts.length; i++){
                const price = state.cartProducts[i].price
                ta+=(parseFloat(price.slice(1))*parseInt(state.cartProducts[i].quantity))           
            }
            console.log(ta)
            state.totalAmount = ta
            localStorage.setItem("amount" , JSON.stringify(ta))
        }
    }
})

export default cartSlice