import React, { useState } from 'react'
import data from './data.js'
import { useDispatch, useSelector } from 'react-redux'
import { addtocart, decreaseqty, removefromcart } from './Slice/CartSlice.js'
const ProductCard = () => {

    let [productdata,setproductdata] = useState(data)
    let dispatch = useDispatch()
    let cartdata = useSelector((state)=>state.cart.value)
    
    

  return (
    <div>
        <table>

            <tbody>

            {

                productdata.map((item)=>
                (<tr key={item.id}>
                    <td>{item.title}</td>
                    <td>{item.price}</td>
                    <td>{item.category}</td>
                    <td>{item.stock}</td>
                    <td><button onClick={() => dispatch(addtocart({...item,qty:1}))}>Add to cart</button></td>
                </tr>)
                )              
            }</tbody>
        </table>

        <hr/>

        <button onClick={()=> console.log(cartdata)}>show cart</button>
        <table>

            <tbody>

            {

                cartdata.map((item)=>
                (<tr key={item.id}>
                    <td>{item.title}</td>
                    <td>{item.price}</td>
                    <td>{item.category}</td>
                    <td>{item.stock}</td>
                    <td>{item.qty}</td>
                    <td><button onClick={()=>dispatch(removefromcart(item))}>Remove Item</button></td>
                    <td><button onClick={()=>dispatch(decreaseqty(item))}>Decrease Quantity </button></td>
                </tr>)
                )              
            }</tbody>
        </table>

    </div>
  )
}

export default ProductCard