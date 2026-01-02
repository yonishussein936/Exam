import React from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import Header from './component/Header'
import Banner from './component/Banner'
import Client from './component/Client'
import Community from './component/Community'
import Blog from './component/Blog'
import Cart from './component/Cart'
import Footer from './component/Footer'





const App = () => {
  return (
    <Router>
      <div className='max-w-4xl  max-auto  p-2'>
        <Header/>
        <Banner/>
        <Client/>
        <Community/>
        <Blog/>
        <Cart/>
        <Footer/>
      
       
      </div>
    </Router>
   
   
  





    
  )
}

export default App