import React from 'react'

const search = ({searchTerm,setSearchTerm}) => {
  return (
    <div className='search'>
        <div>
            <img src="Vector.svg" alt="N/A" />
            <input type='text' placeholder='Search Your Movie' 
            value={searchTerm} 
            onChange={(e)=>setSearchTerm(e.target.value)}/>
        </div>

    </div>
  )
}

export default search