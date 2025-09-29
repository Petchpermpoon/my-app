'use client';
import React from "react";

const AddToCart = () => {
  return (
    <div>
        <button onClick={() => console.log("clicked")} className="bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded-lg">
            Add to Cart
        </button>
        {/* <button className="btn btn-primary" onClick={() => console.log("clicked")}>
            Add to Cart
        </button> */}
    </div>
  )
}

export default AddToCart;