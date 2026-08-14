import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'

export default function Products() {
     const [data , setData] = useState([])
     const [pageNo , setPageNo] = useState(1)
     const ITEMS_PER_PAGE = 5
     const PAGES = data.length /ITEMS_PER_PAGE
     let arr = new Array(PAGES).fill(0) 
     let start = (pageNo-1)*ITEMS_PER_PAGE
     let end = start + ITEMS_PER_PAGE
     

  useEffect(()=>{
          async function fetchData() {
                 let res = await  fetch("https://dummyjson.com/products")
                  res  = await res.json()
                  console.log(res)
                  setData(res.products)
          }
          fetchData()
  },[])
  function handlePrev() {
    if(pageNo==1) return 
      setPageNo(pageNo-1)
  }
   function handleNext() {
    if(pageNo ==PAGES ) return 
       setPageNo(pageNo+1)
  }
  return (
    <div>
        <h1>Products</h1>
        <center><div className="">
          <button className="pageNo" onClick={()=> handlePrev()}>Prev</button>
             {
             data.length != 0 &&  arr.map((ele,idx)=><button 
              key={idx} 
              className={'pageNo ' + (idx+1==pageNo ? "colorPage" : "")}
              onClick={()=> setPageNo(idx+1)}
              >{idx+1}</button>)
             }
             <button className="pageNo" onClick={()=> handleNext()}>Next</button>
        </div></center>
        <center> <div className="show">
          {
            data.length !=0 && data.slice(start,end).map((product)=><ProductCard key={product.id} product={product}/>)
          }
         </div></center>
    </div>
  )
}

// start = (pageNo -1) * items per page
//end = start + items_per_page
// 1st = 0 to 5 
// 2nd = 5 to 10
// 3rd = 10 to 15


// (pageNo -1 )* ITEMS_PER_PAGE  + ITEMS_PER_PAGE =  20

// page * ITEMS_PER_PAGE = 20

// pageNo =5 
// ITEMS_PER_PAGE=4
