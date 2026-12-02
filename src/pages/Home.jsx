import React from 'react'
import { useState } from 'react'
import { getCategories } from '../utils'
import { useEffect } from 'react'
import { CatagorieCard } from '../components/CatagorieCard'

export const Home = () => {
    const [categories, setCategories] = useState(null)

    useEffect(() => {
        getCategories().then(setCategories)
    }, [])
    
  return (
    <div className=' p-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
       {categories && categories.map(obj=>
            <CatagorieCard key={obj.id} {...obj}/>
       )}

    </div>
  )
}

