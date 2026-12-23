import React, { useState } from 'react'

const Data = () => {
  const [data, setData] = useState({ userName: '', userAge: '', userEmail: '' })
  const [input, setinput] = useState([])
  const [edit, setEdit] = useState(null)

  const handletext = (e) => {
    setData({ ...data, [e.target.name]: e.target.value })
  }

  const handleclick = (e) => {
    e.preventDefault()
    const copy = { ...data }
    setinput((p) => [...p, copy])
    setData({ userName: '', userAge: '', userEmail: '' })
    alert('Data added successfully')
  }

  const handleEdit = (e, i) => {
    setData(e)
    setEdit(i)
  }

  const handleUpdate = () => {
    setinput((p) => [...p].map((e, i) => (i == edit ? data : e)))
    setData({ userName: '', userAge: '', userEmail: '' })
    setEdit(null)
  }

  const handleDelete = (index) => {
    setinput((p) => [...p].filter((e, i) => i !== index))
  }

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div className="bg-white/90 border border-pink-200 rounded-2xl p-6 shadow-sm shadow-pink-100">
        <h2 className="font-display text-2xl font-bold text-rose-950 mb-4">User Details</h2>
        <form onSubmit={handleclick} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="text"
            onChange={handletext}
            value={data.userName}
            name="userName"
            placeholder="Enter the Name"
            className="border border-pink-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 transition"
          />
          <input
            type="text"
            onChange={handletext}
            value={data.userAge}
            name="userAge"
            placeholder="Enter the Age"
            className="border border-pink-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 transition"
          />
          <input
            type="email"
            onChange={handletext}
            value={data.userEmail}
            name="userEmail"
            placeholder="Enter the Email"
            className="border border-pink-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400 transition"
          />

          <div className="sm:col-span-3">
            {edit == null ? (
              <input
                type="submit"
                value="Adding"
                className="w-full sm:w-auto cursor-pointer bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-semibold px-6 py-2.5 rounded-xl shadow-sm shadow-pink-300 transition-all"
              />
            ) : (
              <button
                type="button"
                onClick={handleUpdate}
                className="w-full sm:w-auto cursor-pointer bg-gradient-to-r from-fuchsia-500 to-pink-600 hover:from-fuchsia-600 hover:to-pink-700 text-white font-semibold px-6 py-2.5 rounded-xl shadow-sm shadow-pink-300 transition-all"
              >
                Update
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="space-y-3">
        {input.map((e, i) => (
          <div
            key={i}
            className="bg-white/90 border border-pink-200 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 hover:border-pink-300 transition"
          >
            <div>
              <h2 className="text-lg font-bold text-rose-950">{e.userName}</h2>
              <h2 className="text-sm text-slate-600">{e.userAge}</h2>
              <h2 className="text-sm text-pink-600">{e.userEmail}</h2>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleEdit(e, i)}
                className="bg-pink-100 hover:bg-pink-200 text-pink-800 font-medium px-4 py-2 rounded-lg transition"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(i)}
                className="bg-rose-100 hover:bg-rose-200 text-rose-700 font-medium px-4 py-2 rounded-lg transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Data
