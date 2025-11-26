import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between bg-slate-700 text-white py-3'>
        <div className="logo font-bold text-xl mx-9">
            iTask
        </div>
        <ul className='flex mx-9 gap-3' >
            <li className='cursor-pinter hover:font-bold transition-all' >Home</li>
            <li className='cursor-pinter hover:font-bold transition-all' >Task List</li>
        </ul>

    </nav>
  )
}

export default Navbar
