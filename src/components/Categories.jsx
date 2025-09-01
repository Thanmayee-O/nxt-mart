import { useState , useEffect} from "react"



function Categories(props){
    const {packages} = props
    const [click, setClick] = useState("All")
    

    const selectCategory = (name)=>{
      setClick(name)
    }
    return (
         
         <div>
             <h1 className="text-xl text-[#088C03] font-semibold ml-4 mt-8">Categories</h1>
              <ul className="flex flex-col justify-start items-start max-h-[500px] overflow-y-auto mr-7 no-scrollbar">
            <li
               className={`px-3 py-2 ml-2 mt-2 font-semibold ${
               click === "All" ? "text-white bg-[#088C03] rounded-lg" : ""}`} onClick={() => selectCategory("All")}>All
             </li>
           {packages.map((each) => (
          <li
            key={each.name} className={`ml-2 px-2 py-2 font-semibold ${click === each.name? "text-white bg-[#088C03] rounded-lg": ""}`}>
            <a href={`#${each.name}`} onClick={() => selectCategory(each.name)} className="scroll-mt-[100px]">{each.name}</a>
          </li>
        ))}
      </ul>
    </div>
    
  );
}

export default Categories


