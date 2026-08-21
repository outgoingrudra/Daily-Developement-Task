import React from 'react'

export default function ProductCard({product}) {
  return (
    <div className="product-card">
        <img src={product.thumbnail} alt="" className="" />
        <span className="title">{product.title}</span>
        <div className="left"><button className="">Go</button></div>
    </div>
  )
}
