import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { AddToCart } from './CartAction';

const UI = () => {
    const dispatch = useDispatch();
    const cartdata = useSelector((state) => state.item);

    const product = [
        { id: 1, productname: "car", price: 100000 },
        { id: 2, productname: "bike", price: 200000 },
        { id: 3, productname: "Mobile", price: 56700 }
    ];

    console.log("Cart Data:", cartdata);

    return (
        <div style={{ backgroundColor: "grey", borderRadius: "10px", padding: "20px" }}>
            <ol>
                {product.map((value) => (
                    <li key={value.id}>
                        {value.productname} - {value.price}
                        <button onClick={() => dispatch(AddToCart(value))}>
                            Add Product
                        </button>
                    </li>
                ))}
            </ol>

            <h3>Cart Items:</h3>
            <ul>
                {cartdata.map((item, index) => (
                    <li key={index}>{item.productname} - {item.price}</li>
                ))}
            </ul>
        </div>
    )
}

export default UI;