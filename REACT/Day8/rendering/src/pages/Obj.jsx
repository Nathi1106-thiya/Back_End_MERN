// import React, { useState } from 'react'


// Task-4



// const Obj = () => {
//     const[obj,setObj]=useState({Name:"Nathi",Age:20,Country:"TamilNadu",city:"Trichy"})
//     const handleadd=()=>{
//         setObj((p)=>({...p,Email:"Nathi@gmail.com"}))
//     }

//     const handleupt=()=>{
//         const copy={...obj,Country:"Canada"}
//         setObj(copy)
//     }
//     const handledelete=()=>{
//      setObj((p) => {
//     const copy = { ...p}
//     delete copy.city
//     return copy
// })
//     }
//   return (
//     <>
//    <div>
//     <button onClick={handleadd}>Add</button>
//       <button onClick={handleupt}>Update</button>
//       <button onClick={handledelete}>Delete</button>
//    </div>
//    <div>
//     <h2>Name:{obj.Name}</h2>
//     <h2>Age:{obj.Age}</h2>
//     <h2>Country:{obj.Country}</h2>
//     <h2>City:{obj.city}</h2>
//     <h2>Email:{obj.Email}</h2>
//    </div>
//     </>
//   )
// }

// export default Obj


// TASK-5

import React, { useState } from 'react'

const Obj = () => {

    const [product, setProduct] = useState({
        name: "Laptop",
        price: 45000,
        stock: 10
    })

    const handleClick = () => {
        setProduct((p) => ({ ...p, brand: "HP" }))
    }

    const handleUpdate = () => {
        const copy = { ...product, price: 50000 }
        setProduct(copy)
    }

    const handleincre = () => {
        setProduct((p) => ({ ...p, stock: p.stock + 1 }))
    }

    const handledere = () => {
        setProduct((p) => ({ ...p, stock: Math.max(0, p.stock - 1) }))
    }

    const handleDis = () => {
        setProduct((p) => ({ ...p, price: p.price * 0.9 }))
    }

    const handleDelete = () => {
        setProduct((p) => {
            const copy = { ...p }
            delete copy.brand
            return copy
        })
    }

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-5">

            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6 md:p-8">

                {/* Heading */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-slate-800">
                        Product Management
                    </h1>
                    <p className="text-slate-500 mt-2">
                        Manage your product details easily
                    </p>
                </div>

                {/* Product Details */}
                <div className="bg-slate-50 rounded-xl p-6 mb-7">

                    <h2 className="text-xl font-semibold text-slate-700 mb-5">
                        Product Details
                    </h2>

                    <div className="grid grid-cols-2 gap-4">

                        <div className="bg-white p-4 rounded-lg border">
                            <p className="text-sm text-slate-500">Product Name</p>
                            <h3 className="text-lg font-semibold text-slate-800">
                                {product.name}
                            </h3>
                        </div>

                        <div className="bg-white p-4 rounded-lg border">
                            <p className="text-sm text-slate-500">Price</p>
                            <h3 className="text-lg font-semibold text-green-600">
                                ₹{product.price.toLocaleString("en-IN")}
                            </h3>
                        </div>

                        <div className="bg-white p-4 rounded-lg border">
                            <p className="text-sm text-slate-500">Stock</p>
                            <h3 className="text-lg font-semibold text-blue-600">
                                {product.stock} Units
                            </h3>
                        </div>

                        <div className="bg-white p-4 rounded-lg border">
                            <p className="text-sm text-slate-500">Brand</p>
                            <h3 className="text-lg font-semibold text-purple-600">
                                {product.brand || "Not Added"}
                            </h3>
                        </div>

                    </div>
                </div>

                {/* Actions */}
                <div>
                    <h2 className="text-xl font-semibold text-slate-700 mb-4">
                        Manage Product
                    </h2>

                    <div className="grid grid-cols-2 gap-3">

                        <button
                            onClick={handleClick}
                            className="bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-medium transition">
                            + Add Brand
                        </button>

                        <button
                            onClick={handleUpdate}
                            className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition">
                            Update Price
                        </button>

                        <button
                            onClick={handleincre}
                            className="bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-medium transition">
                            + Increase Stock
                        </button>

                        <button
                            onClick={handledere}
                            className="bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-medium transition">
                            - Decrease Stock
                        </button>

                        <button
                            onClick={handleDis}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium transition">
                            10% Discount
                        </button>

                        <button
                            onClick={handleDelete}
                            className="bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-medium transition">
                            Delete Brand
                        </button>

                    </div>
                </div>

                {/* Footer */}
                <p className="text-center text-sm text-slate-400 mt-7">
                    Product Management System
                </p>

            </div>
        </div>
    )
}

export default Obj

