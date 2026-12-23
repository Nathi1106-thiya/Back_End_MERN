


// task-8

// const ArrofObj = () => {
//   const [employees, setEmployees] = useState([
//   { id: 1, name: "Arun", salary: 25000 },
//   { id: 2, name: "Kumar", salary: 30000 },
//   { id: 3, name: "Priya", salary: 35000 }
// ]);

//  const handleNew = () => {
//         // const newEmployee = {
//         //     id:4,
//         //     name: "Nathi",
//         //     salary: 50000
//         // }
//         // setEmployees((p) => [...p, newEmployee])

//         const copy=[...employees,{id: 4, name: "Nathi", salary: 50000}]
//         setEmployees(copy)  
//     }
//   return (
//    <>
//    <div>
//     <button onClick={handleNew}>Add Employee</button>
//    </div>
//    <div>
//     {employees.map((e)=>(
//       <div>
//       <h2>{e.id}</h2>
//       <h2>{e.name}</h2>
//       <h2>{e.salary}</h2>
//       </div>
//     ))}
//    </div>
//    </>
//   )
// }

// export default ArrofObj


import React, { useState } from 'react'

const ArrofObj = () => {

    const [employees, setEmployees] = useState([
        { id: 1, name: "Arun", salary: 25000 },
        { id: 2, name: "Kumar", salary: 30000 },
        { id: 3, name: "Priya", salary: 35000 }
    ])

    const handleNew = () => {

        const copy = [...employees, {
            id: 4,
            name: "Nathi",
            salary: 50000
        }]

        setEmployees(copy)
    }

    return (
        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-3xl mx-auto">

                <h1 className="text-3xl font-bold text-center text-slate-800 mb-8">
                    Employee Management
                </h1>

                <div className="bg-white rounded-xl shadow-md p-6 mb-6">

                    <h2 className="text-xl font-semibold text-slate-700 mb-4">
                        Employee List
                    </h2>

                    <div className="space-y-4">

                        {employees.map((e) => (
                            <div
                                key={e.id}
                                className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex items-center justify-between"
                            >

                                <div>
                                    <h2 className="text-lg font-bold text-slate-800">
                                        {e.name}
                                    </h2>

                                    <p className="text-sm text-slate-500">
                                        Employee ID: {e.id}
                                    </p>

                                    <p className="text-green-600 font-semibold mt-1">
                                        Salary: ₹{e.salary.toLocaleString("en-IN")}
                                    </p>
                                </div>

                               

                            </div>
                        ))}

                    </div>

                    <button
                        onClick={handleNew}
                        className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition"
                    >
                        + Add Employee
                    </button>

                </div>

                <p className="text-center text-sm text-slate-500">
                    Total Employees: {employees.length}
                </p>

            </div>

        </div>
    )
}

export default ArrofObj