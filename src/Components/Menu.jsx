



import React, { useState } from 'react'

function Menu() {
    const [menu , setMenu] = useState(false)

    let items = ["apple" , "banana" ,"cherry", " orange" ," grape" ]
  return (
    <div className='bg-blue-300 w-100% h-screen flex justify-center items-center'>

        <div className=''>
            <button className='bg-amber-300 w-25 h-10 flex justify-center items-center border rounded-sm italic' onClick={() => setMenu(!menu)}>Drop Down</button>
           
           <div className='bg-amber-300 text-red-600 flex justify-center items-center mt-10 w-30 h-fit rounded-md '>
                        {menu && <ul>
                {items.map((key , id) => (
                    <li key={id}>{key}</li>
                ))}
            </ul>
} 
           </div>
    


        </div>
      
    </div>
  )
}

export default Menu
