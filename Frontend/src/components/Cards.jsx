import React from 'react'

function Cards({item}) {
  return (
    <>
    <div>
      <div className="card bg-base-100 w-96 shadow-sm hover:scale-105 duration-200 z-0 border">
  <figure>
    <img
      src={item.image}
      alt={item.name} />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{item.name}</h2>
    <p>{item.title}</p>
    <div className="card-actions justify-between">
    <div className='badge badge-outline'>Rs.{item.price}</div>
      <button className=" curson-pointer  px-2 py-1 rounded-full border border-[2px] btn btn-primary hover:bg-pink-500 ">Buy Now</button>
    </div>
  </div>
</div>
    </div></>
  )
}

export default Cards
