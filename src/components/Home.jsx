import { useEffect, useState } from "react"
import Footer from "./Footer"
import Header from "./Header"
import Categories from "./Categories"
import Products from "./Products"
import Loader from "./Loader"
import CategoriesMobile from "./CategoriesMobile"
import FooterMobile from "./FooterMobile"
function Home(){
    const [loading, setLoading] = useState(false)
    const [packages, setPackages] = useState([])
    const [isMobile, setIsMobile] = useState(window.matchMedia("(max-width: 768px)").matches);
    
    useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    const handleResize = (e) => setIsMobile(e.matches);
    mediaQuery.addEventListener("change", handleResize);
    return () => mediaQuery.removeEventListener("change", handleResize);
  }, []);

    function fetchProducts(){
            setLoading(true)
            async function fn(){
            const response = await fetch("https://apis2.ccbp.in/nxt-mart/category-list-details")
            const jsonResponse = await response.json()
            setPackages(jsonResponse.categories)
            setLoading(false)
        }
        fn()
       
    }
     useEffect(fetchProducts,[])
   
    
    return(
        isMobile ? (
        <>
        <div className="sticky top-0 bg-[#ffffff] z-11">                                        
            <CategoriesMobile/>
        </div>
         <div>
            {loading && <Loader loading={loading}/>}
            <div className="z-10 relative">
               <div>
                    {packages.map((each)=>{
                        return(
                            <div className="mb-8" id={each.name}>
                               <div className="flex flex-row">
                                <h2 className="text-lg font-semibold ml-2.5">{each.name}</h2>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 mt-1 ml-1">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                                </svg>
                            </div>
                                <Products each={each} />
                            </div>
                        )
                    })}
                </div>
            </div>
            <footer className="w-full bottom-0 w-screen z-50 sticky bg-[#ffffff]">
                <FooterMobile/>
            </footer>
        </div>
    </>
        )
        :
        (<div>
            {loading && <Loader loading={loading}/>}
            <header className="sticky w-screen top-0 z-50 z-50 bg-[#ffffff]">
                <Header />
            </header>
            <div className="grid grid-cols-[15%_84%] gap-4 z-10 relative z-40">
                <div className="sticky top-0 self-start w-[20vw]">
                    <Categories packages={packages} />
                </div>
                <div className="mt-8 ml-4">
                    {packages.map((each)=>{
                        return(
                            <div className="mb-8" id={each.name}>
                               <div className="flex flex-row">
                                <h2 className="text-lg font-semibold ml-2.5">{each.name}</h2>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 mt-1 ml-1">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                                </svg>
                            </div>
                                <Products each={each} />
                            </div>
                        )
                    })}
                </div>
            </div>
            <footer className="w-full bottom-0 w-screen z-50">
                <Footer />
            </footer>
        </div>
    )
)
}
export default Home