import Header from './Header'
import Footer from './Footer'
import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import cartSlice from '../redux/slices/CartSlice'
import Count from './Count'
import { Link, useNavigate } from 'react-router-dom'
import FooterMobile from './FooterMobile'


const actions =   cartSlice.actions

const CartMobile = () =>{
   const navigate = useNavigate()
   const cartProducts = useSelector((store)=>{
      return store.cartState.cartProducts 
   })
   const cartQuantity = useSelector((store)=>{
      return store.cartState.cartQuantity
   })
   const totalAmount = useSelector((store)=>{
      return store.cartState.totalAmount
   })
    
  const dispatch = useDispatch()
  function onIncrement(item){
        dispatch(actions.addItem(item))
        dispatch(actions.amount())
    }
    function onDecrement(item){
        dispatch(actions.deleteItem(item))
        dispatch(actions.amount())     
    }
    const onNavigate= ()=>{
        navigate('/payment')
    }
    return(
        <>
        {cartProducts.length!==0 ? <div className='flex flex-col justify-between overflow-y-auto no-scrollbar'>
           <h1 className='text-center mt-3'>Checkout</h1>
           <h1 className='text-right mr-3'>Items: {cartProducts.length}</h1>
          <div className='flex flex-col justify-between'>
            <ul>
           {cartProducts.map((item)=>{
                return(
                <>
                <div className='mt-10 ml-2'>
                <div className='flex flex-row justify-between items-center mb-2 mt-2'>
                <div className='flex flex-row justify-start items-center'>
                  <img src={item.image} className='h-[120px] w-[150px] rounded-sm' alt={item.name} />
                  <div className='flex flex-col ml-10'>
                    <p className="text-sm font-medium line-clamp-2">{item.name}</p>
                    <p className="text-sm text-[gray] m-1">{item.weight}</p>
                    <p className="text-sm font-semibold">{item.price}</p>
                  </div>
                </div>
                <div className="flex flex-row border-2 border-[#088C03] text-[#088C03] rounded-md py-1 px-3 mr-6">
                  <button onClick={()=>onIncrement(item)} className="">+</button>
                  <p className="mx-2.5"><Count cartProducts={cartProducts} id={item.id}/></p>
                  <button onClick={()=>onDecrement(item)} className="">-</button>
                </div>
              </div>
              </div>
            </>
            )
           })}
           </ul>
            <div className="flex flex-row justify-around mr-4 my-4" style={{"margin-bottom" : "20%"}}>
          <p className='mb-6'> Total ({cartProducts.length} items) : ₹{totalAmount}</p>
          <button className='bg-[#088C03] px-3 rounded-lg text-[#ffffff] mb-6 py-1' onClick={onNavigate}>Checkout</button>
        </div> 
        </div> 
         <footer className="w-full bottom-0 z-50 fixed bg-[#ffffff] mt-6">
                <FooterMobile/>
            </footer>
        </div> : 
        <>  
        <div className='flex flex-col'>
           <div className='flex flex-col justify-center items-center min-h-[88vh]'>
        <img src="https://res.cloudinary.com/dpqs7ibuh/image/upload/v1754391602/Logo_qzeygb.png" alt="logo" className='size-12'/>
        <p className='mt-1'>Cart is empty</p>
      </div>
      <footer className="w-full bottom-0 z-50 sticky bg-[#ffffff] mt-6">
                <FooterMobile/>
            </footer>
        </div>
            </>}
        
        
       </>
    )
}

export default CartMobile