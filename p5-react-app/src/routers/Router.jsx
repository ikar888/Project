import { Routes, Route } from 'react-router-dom'
import AboutPage from '../pages/AboutPage'
import DashboardPage from '../pages/DashboardPage'
import HomePage from '../pages/HomePage'
import SignUpPage from '../pages/SignUpPage'
import LoginPage from '../pages/LoginPage'
import NavBar from '../components/NavBar'

const Router = () => {

  return (
    <>
    <NavBar />
      <Routes>
        <Route path='/' element={<HomePage />}/>
        <Route path='/about' element={<AboutPage />}/>
        <Route path='/dashboard' element={<DashboardPage />}/>
        <Route path='/login' element={<LoginPage />}/>
        <Route path='/signup' element={<SignUpPage />}/>
      </Routes>
    </>
  )
}

export default Router