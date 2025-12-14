import React, { useState } from 'react'
import './Home.css'
import Header from '../../components/Header/Header'
import AppDownload from '../../components/AppDownload/AppDownload'
import SweetsList from '../../components/SweetsList/SweetsList'

const Home = () => {

  const [category, setCategory] = useState("All")

  return (
    <div>
      <Header></Header>
      <SweetsList />
      <AppDownload />
    </div>
  )
}

export default Home
