import Header from './Header'
import Footer from './Footer'
import { useState , useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import cartSlice from '../redux/slices/CartSlice'
import Count from './Count'
import { Link, useNavigate } from 'react-router-dom'
import CartMobile from './CartMobile'
import FooterMobile from './FooterMobile'


const actions =   cartSlice.actions
function Cart() {
   const navigate = useNavigate()
   const [isMobile, setIsMobile] = useState(window.matchMedia("(max-width: 768px)").matches);
       
       useEffect(() => {
       const mediaQuery = window.matchMedia("(max-width: 768px)");
       const handleResize = (e) => setIsMobile(e.matches);
       mediaQuery.addEventListener("change", handleResize);
       return () => mediaQuery.removeEventListener("change", handleResize);
     }, []);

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
  return (
   isMobile ? 
    <> 
   <div>
      <CartMobile/>
    </div>
   </>
     :
    (<div>
      <Header/>
      {cartProducts.length!==0?<div>
        <h1 className='font-bold text-2xl mt-10 ml-34'>Items</h1>
        <ul className='flex flex-col justify-start mx-34 mt-6 border-2 border-[#D8D8D8] p-2 rounded-lg mb-3'>
          {cartProducts.map((item)=>{
            return(
              <>
              <li className='flex flex-row justify-between items-center mb-2 mt-2'>
                <div className='flex flex-row justify-start items-center'>
                  <img src={item.image} className='h-[120px] w-[150px]' alt={item.name} />
                  <div className='flex flex-col ml-10'>
                    <p className="text-sm font-medium line-clamp-2">{item.name}</p>
                    <p className="text-sm text-[gray] m-1">{item.weight}</p>
                    <p className="text-sm font-semibold">{item.price}</p>
                  </div>
                </div>
                <div className="flex flex-row border-1 border-[#088C03] text-[#088C03] rounded-md py-1 px-3 mr-6">
                  <button onClick={()=>onIncrement(item)} className="">+</button>
                  <p className="mx-2.5"><Count cartProducts={cartProducts} id={item.id}/></p>
                  <button onClick={()=>onDecrement(item)} className="">-</button>
                </div>
              </li>
              <div className='h-0.5 bg-gray-300'></div>
              </>
            )
          })}
           <div className='flex flex-row justify-end items-center mr-4 my-4'>
          <p>Total ({cartProducts.length} items) : ₹{totalAmount}</p>
          <button className='bg-[#088C03] px-3 py-2 rounded-lg text-[#ffffff] ml-2' onClick={onNavigate}>Checkout</button>
        </div>
        </ul>
     </div> 
      :

      
      <div className='flex flex-col min-h-[52vh]'>
        <div className='flex-1 flex flex-col justify-center items-center'>
        <img src="https://res.cloudinary.com/dpqs7ibuh/image/upload/v1754391602/Logo_qzeygb.png" alt="logo" className='size-12 ml-3'/>
        <p>Cart is empty</p>
        </div>
      </div> 
      }
        <footer className="bottom-0 w-screen z-50">
            <Footer /> 
        </footer>
      </div>
      )
  
    )
}

export default Cart