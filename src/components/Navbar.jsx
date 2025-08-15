import React from 'react'

function Navbar() {
  return (
    <nav className='flex justify-between bg-purple-800 text-white p-3'>
        <div className="logo">
            <span className='text-2xl font-bold mx-9'>
            Task-Go
            </span>
        </div>
        <ul className='flex gap-10 mx-9'>
            <li className='cursor-pointer hover:transform hover:scale-110 hover:font-bold'>Your Task</li>
            <li className='cursor-pointer hover:transform hover:scale-110 hover:font-bold'>Home</li>
        </ul>
    </nav>
  )
}

export default Navbar