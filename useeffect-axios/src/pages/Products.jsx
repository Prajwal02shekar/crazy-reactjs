import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Products = () => {
    let [products, setProducts] = useState([])

    useEffect(() => {
        axios.get('https://fakestoreapi.com/products')
            .then((res) => {
                console.log(res.data)
                setProducts(res.data)
            })
    }, [])
    return (
        <div>

            {
                products.map((prod) => {
                    console.log(prod)
                    return (
                        <>
                            <h2>{prod.title}</h2>
                            <img src={prod.image} height={100} width={100} alt="" />
                        </>
                    )
                })
            }
        </div>
    )
}

export default Products
