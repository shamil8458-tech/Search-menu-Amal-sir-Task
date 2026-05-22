import React, { useState } from 'react'

function Search() {
    const [search , setSearch] = useState("")

    const datas = ["apple" ,"banana" ,"cherry" ,"grape" , "car" ,"yellow"]

    let filteritem = datas.filter((item) => item.toLowerCase().includes(search.toLocaleLowerCase()))
  return (
    <div className='bg-blue-400  w-screen h-screen flex justify-center items-center '>

        <div className='bg-amber-400 w-auto h-fit rounded flex flex-col items-center mt-10'>
            <input className='bg-amber-100 rounded w-50 h-10 border-2' type="text" placeholder='Search' value={search} onChange={(e) => setSearch(e.target.value)} />

            <ul>
                {filteritem.map((key ,id) => (
                    <li key={id}>{key}</li>
                ))}
            </ul>

        </div>
      
    </div>
  )
}

export default Search
