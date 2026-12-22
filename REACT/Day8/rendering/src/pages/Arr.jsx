
import React, { useState } from 'react'

const Arr = () => {
    const [arr, setArr] = useState([10, 20, 30])
    const [total, setTotal] = useState(0)

    const Handlearr = () => {
        const copy = [...arr, 40, 50, 60]
        setArr(copy)
    }

    const Handleupdate = () => {
        const copy = [...arr]
        const updatepandren = copy.map((e, i) => (i == 0 ? "50" : e))
        setArr(updatepandren)
    }

    const Handledelete = () => {
        const encopy = [...arr]
        const deleted = encopy.filter((e, i) => (i !== 2))
        setArr(deleted)
    }

    const handletotal = () => {
        const copy = [...arr]
        const newone = copy.length
        setTotal(newone)
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-indigo-100 flex justify-center items-center p-6">

            <div className="bg-white w-full max-w-xl p-8 rounded-2xl shadow-2xl">

                <h1 className="text-3xl font-extrabold text-center text-purple-700 mb-2">
                    Array Operations
                </h1>

                <p className="text-center text-gray-500 mb-8">
                    Manage Your Array Easily
                </p>

                {/* Buttons */}
                <div className="grid grid-cols-2 gap-4 mb-8">

                    <button
                        onClick={Handlearr}
                        className="bg-blue-500 text-white py-3 rounded-xl font-semibold hover:bg-blue-600 hover:scale-105 transition duration-300 shadow-md"
                    >
                        + Add
                    </button>

                    <button
                        onClick={Handleupdate}
                        className="bg-purple-500 text-white py-3 rounded-xl font-semibold hover:bg-purple-600 hover:scale-105 transition duration-300 shadow-md"
                    >
                        Update
                    </button>

                    <button
                        onClick={Handledelete}
                        className="bg-red-500 text-white py-3 rounded-xl font-semibold hover:bg-red-600 hover:scale-105 transition duration-300 shadow-md"
                    >
                        Delete
                    </button>

                    <button
                        onClick={handletotal}
                        className="bg-emerald-500 text-white py-3 rounded-xl font-semibold hover:bg-emerald-600 hover:scale-105 transition duration-300 shadow-md"
                    >
                        Total
                    </button>

                </div>

                {/* Array Display */}
                <div className="bg-purple-50 p-5 rounded-xl">

                    <h2 className="text-xl font-bold text-purple-800 mb-4 text-center">
                        Array Values
                    </h2>

                    <div className="flex flex-wrap justify-center gap-4">

                        {arr.map((e, i) => (
                            <div
                                key={i}
                                className="bg-gradient-to-br from-purple-500 to-indigo-500 text-white w-16 h-16 rounded-xl flex justify-center items-center shadow-lg hover:scale-110 transition duration-300"
                            >
                                <h1 className="text-xl font-bold">{e}</h1>
                            </div>
                        ))}

                    </div>

                </div>

                {/* Total Display */}
                <div className="mt-6 bg-emerald-50 border border-emerald-200 p-5 rounded-xl text-center">

                    <h3 className="text-lg font-semibold text-emerald-700">
                        Total Count
                    </h3>

                    <h1 className="text-4xl font-extrabold text-emerald-600 mt-2">
                        {total}
                    </h1>

                </div>

            </div>
        </div>
    )
}

export default Arr

