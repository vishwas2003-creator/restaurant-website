import React from 'react'
import './App.css'
import './index.css'
import Header from './components/Header.jsx'
import BannerSection from "./components/BannerSection.jsx";
import {Category,Brands} from "./components/Category.jsx";
import  TrendingProducts from "./components/trending.jsx"
import AdSection from './components/ad section .jsx';
import BestSellingProducts from './components/BestProducts.jsx';
import  PopularProducts from './components/popular.jsx';
import JustArrived from './components/justarrived.jsx';
import LatestBlog from './components/Blog.jsx';
import AppPromoSection from './components/Phone.jsx';
import PeopleLookingFor from './components/lookingfor.jsx';
import FeaturesSection from './components/FeaturesSection.jsx';
import Footer from './components/Footer.jsx';
const App = () => {
  return (
    <>
      <Header />
      <BannerSection/>
      <Category />
      <Brands />
     < TrendingProducts/>
    < AdSection />
    <BestSellingProducts/>
    <PopularProducts/>
    <JustArrived/>
    <LatestBlog/>
    <AppPromoSection/>
    <PeopleLookingFor/>
    <FeaturesSection/>
    <Footer/>
    </>
  )
}

export default App
