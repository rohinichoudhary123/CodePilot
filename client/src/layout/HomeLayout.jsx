import React from 'react'
import Editer from '../componets/Editer'
import SearchBar from '../componets/SearchBar'
import Footer from '../componets/Footer'

const HomeLayout = () => {
  return (
    <div className='  flex flex-col'>
       <SearchBar/>
        <Editer/>
        <Footer/>
    </div>
  )
}

export default HomeLayout