import React, { useState } from 'react'
import Navbar from './navbar/Navbar'
import Login from './Modal/Login';

const Home = () => {
    const [openModal,setOpenModal] = useState(false);

    const toggleModal = () =>{
        setOpenModal((prev)=>!prev);
    }
  return (
    <div>
        <Navbar toggleModal= {toggleModal}/>
        <Login toggleModal= {toggleModal} status={openModal}/>
    </div>
  )
}

export default Home
