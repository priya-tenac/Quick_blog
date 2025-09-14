
// import BlogList from '../component/BlogList'
// import Footer from '../component/footer'
// import Header from '../component/Header'
// import Navbar from '../component/Navbar'
// import Newsletter from '../component/Newsletter'

// const Home = () => {
//   return (
//     <>
//       <Navbar/>
//       <Header/>
//       <BlogList/>
//       <Newsletter></Newsletter>
//       <Footer/>
//     </>
//   )
// }

// export default Home
import React from 'react'
import Navbar from '../components/Navbar'
import Header from '../components/Header'
import BlogList from '../components/BlogList'
import Newsletter from '../components/Newsletter'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <>
      <Navbar/>
      <Header/>
      <BlogList />
      <Newsletter />
      <Footer />
    </>
  )
}

export default Home
