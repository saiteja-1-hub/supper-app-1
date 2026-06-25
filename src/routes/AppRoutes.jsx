import {Routes, Route, Navigate} from 'react-router-dom'

import './AppRoutes.css'

import Categories from '../pages/Categories'
import Movies from '../pages/Movies'
import Dashboard from '../pages/Dashboard'
import Register from '../pages/Register'

import ProtectedRoute from  './ProtectedRoute'


function AppRoutes(){
  return (
  <>
    <Routes>

      <Route path="/" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute type="dashboard">
            <Dashboard  />
          </ProtectedRoute>
        }
      />

      <Route
       path="/movies"
        element={
          <ProtectedRoute type="movies">
            <Movies/> 
          </ProtectedRoute>
      }  
      />

      <Route  
        path="/categories"  
        element={
          <ProtectedRoute type="categories">
           <Categories/> 
          </ProtectedRoute>  
      } 
      />

      <Route path="*" element={<Navigate to ="/login" replace />}/>

    </Routes>  
  </>
)
}

export default AppRoutes
