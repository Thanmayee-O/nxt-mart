import React from "react";
import { Link, useNavigate } from "react-router-dom";

const PaymentSuccessful = ()=>{
    const navigate = useNavigate()

    const onReturnHome = ()=>{
      navigate("/home")
    }
    return(
        <div className="flex flex-col justify-center items-center h-screen w-screen">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-10 border-1 border-[#000000] rounded-3xl p-1 font-bold">
          <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
        </svg>
          <br/>
            <h1 className="text-xl font-semibold font-roboto">Payment Successful</h1>
            <br/>
            <p>Thank you for ordering.</p>
            <p>Your payment is successfully completed.</p>
            <br/>
            <button className="bg-[#088C03] rounded-lg px-3 py-2 text-[#ffffff]" onClick={onReturnHome}>Return to Homepage</button>
        </div>
    )
}
export default PaymentSuccessful