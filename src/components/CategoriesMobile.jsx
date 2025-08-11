import React from "react"
import { useState } from "react"
import './hide.css'


const categoriesArr = [
     {
        name : "All",
        img : "https://res.cloudinary.com/dpqs7ibuh/image/upload/v1754748256/grocery-store_1_w1ot2y.png",
        colouredImg : "https://res.cloudinary.com/dybw1km5u/image/upload/v1754818131/grocery-store_c2hl1r.png"

    },
    {
        name : "Fruits & vegetables",
        img : "https://res.cloudinary.com/dpqs7ibuh/image/upload/v1754748109/vegetable_2_mdtao8.png",
        colouredImg : "https://res.cloudinary.com/dybw1km5u/image/upload/v1754818353/vegetable_htxouc.png"

    },
    {
        name : "Cold Drinks & Juices",
        img : "https://res.cloudinary.com/dpqs7ibuh/image/upload/v1754748354/frappe_1_yg8hjd.png",
        colouredImg : "https://res.cloudinary.com/dybw1km5u/image/upload/v1754818692/frappe_1_exb41l.png"
    },
    {
        name: "Beverages",
        img : "https://res.cloudinary.com/dpqs7ibuh/image/upload/v1754748564/fast-food_1_livgql.png",
        colouredImg : "https://res.cloudinary.com/dybw1km5u/image/upload/v1754818760/fast-food_rqwyix.png"
    },
    {
        name : "Foodgrains, Oil & Masala",
        img : "https://res.cloudinary.com/dpqs7ibuh/image/upload/v1754748678/chana-masala_1_gjnga2.png",
        colouredImg : "https://res.cloudinary.com/dybw1km5u/image/upload/v1754818936/chana-masala_1_vw0qru.png"
    }, 
    {
        name : "Bakery, Cakes & Dairy",
        img : "https://res.cloudinary.com/dpqs7ibuh/image/upload/v1754748779/dairy-products_1_olds5m.png",
        colouredImg : "https://res.cloudinary.com/dybw1km5u/image/upload/v1754819064/dairy-products_prnrz5.png"
    },
    {
        name : "Snacks & Branded Foods",
        img : "https://res.cloudinary.com/dpqs7ibuh/image/upload/v1754748564/fast-food_1_livgql.png",
        colouredImg : "https://res.cloudinary.com/dybw1km5u/image/upload/v1754818131/grocery-store_c2hl1r.png"
    },
    {
        name : "Eggs, Meat & Fish",
        img : "https://res.cloudinary.com/dpqs7ibuh/image/upload/v1754748955/proteins_1_lnpiph.png",
        colouredImg : "https://res.cloudinary.com/dybw1km5u/image/upload/v1754819543/proteins_txmmcf.png"
    },
    {
        name : "Gourmet & World Food",
        img : "https://res.cloudinary.com/dpqs7ibuh/image/upload/v1754749066/cereals_1_avjkf2.png",
        colouredImg : "https://res.cloudinary.com/dybw1km5u/image/upload/v1754818131/grocery-store_c2hl1r.png"
    }, 
    {
        name :"Baby Care",
        img : "https://res.cloudinary.com/dpqs7ibuh/image/upload/v1754749125/care_1_lalbam.png",
        colouredImg : "https://res.cloudinary.com/dybw1km5u/image/upload/v1754819762/care_qpec5m.png"
    }, 
    {
        name : "Cleaning & Household",
        img : "https://res.cloudinary.com/dpqs7ibuh/image/upload/v1754749195/tools_1_z04ylj.png",
        colouredImg : "https://res.cloudinary.com/dybw1km5u/image/upload/v1754819871/tools_m9nmr9.png"
    },
    {
        name : "Beauty & Hygiene",
        img : "https://res.cloudinary.com/dpqs7ibuh/image/upload/v1754749450/skincare_1_hwrsu1.png",
        colouredImg : "https://res.cloudinary.com/dybw1km5u/image/upload/v1754819922/cosmetic_wnjipz.png"
    }, 
    {
        name : "Kitchen, Garden & Pets",
        img : "https://res.cloudinary.com/dpqs7ibuh/image/upload/v1754749562/pet-supplies_1_i0tlsv.png",
        colouredImg : "https://res.cloudinary.com/dybw1km5u/image/upload/v1754818131/grocery-store_c2hl1r.png"
    }, 
    {
        name : "Chocolates & Candies",
        img : "https://res.cloudinary.com/dybw1km5u/image/upload/v1754749533/chocolate_upt4hk.png",
        colouredImg : "https://res.cloudinary.com/dybw1km5u/image/upload/v1754820049/chocolate_y7ub8k.png"
    },
    {
        name : "Dry Fruits",
        img : "https://res.cloudinary.com/dybw1km5u/image/upload/v1754749424/pistachio_aizdvk.png",
        colouredImg : "https://res.cloudinary.com/dybw1km5u/image/upload/v1754818131/grocery-store_c2hl1r.png"
    },
    {
        name : "Indian Mithai",
        img : "https://res.cloudinary.com/dybw1km5u/image/upload/v1754748963/laddu_ifonok.png",
        colouredImg : "https://res.cloudinary.com/dybw1km5u/image/upload/v1754820267/laddu_w3iujq.png"
    }

]

function CategoriesMobile(){
    
    const [click , setClick] = useState("All")
    const [img , setImg] = useState(true)
    function selectCategory(name){
        setClick(name)
        setImg(false)
    }

  return(
     <div>
        <ul className="flex flex-row mt-2 justify-start items-start overflow-x-auto no-scrollbar">
            {categoriesArr.map((each) => (
          <li className="flex flex-col justify-center items-center m-4">
            <div className="size-15 flex flex-row justify-center items-center">
            <a  href={`#${each.name}`} onClick={()=> {selectCategory(each.name)}} className="flex flex-row justify-center items-center">
            {click === each.name ? <img src={each.colouredImg} className="size-10 bg-[#088C03] rounded-lg p-2"/> : <img src={each.img} className="size-9 bg-[#F7F7F7] rounded-lg"/>}
            </a>
            </div>
            <p className="line-clamp-2">{each.name}</p>
          </li>
          
        ))}
        
      </ul>
    </div>
    
  )

}
export default CategoriesMobile