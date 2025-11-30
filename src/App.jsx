import { useState } from 'react'
import Aos from 'aos'
import 'aos/dist/aos.css'
// import { useEffect,useState } from 'react'
import Navbar from './component/Navbar'
import Shop from './component/shop'
import Shopcategory from './component/shopcategory'
import { Route, Routes } from 'react-router-dom'
import Product from './component/product'
import Cart from './component/cart'
import Login from './component/login'
import Footer from './component/footer'
import NewsLater from './component/newsLater'

// import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Shop />} />
        <Route path='/men' element={<Shopcategory banner="https://img.freepik.com/premium-vector/black-friday-fashion-sale-facebook-cover-web-banner_615614-1247.jpg?w=2000" category='men' />} />
        <Route path='/woman' element={<Shopcategory banner="https://img.freepik.com/premium-psd/fashion-sales-social-media-facebook-cover-webinar-design_671392-884.jpg?w=1480" category='woman' />} />
        <Route path='/kids' element={<Shopcategory banner="https://img.freepik.com/free-vector/flat-design-kids-store-facebook-cover_23-2149619772.jpg?t=st=1764495879~exp=1764499479~hmac=24085d2aaced28f7ad6407b47e3f2b632b4e12b89eab78bfe0c9fed7294d8fe9&w=2000" category='kid' />} />
        <Route path='/product' element={<Product />} />
        <Route path='/product/:productId' element={<Product />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<Login />} />
      </Routes>
       <NewsLater/>
      <Footer />


    </>
  )
}

export default App
