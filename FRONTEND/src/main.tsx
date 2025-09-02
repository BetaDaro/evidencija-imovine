import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { NavBar } from './components/NavBar';
import AssetsPage from './pages/Assets';
import CategoriesPage from './pages/Categories';
import LocationsPage from './pages/Locations';
import EmployeesPage from './pages/Employees';

function App(){
  return (<>
    <NavBar />
    <Routes>
      <Route path='/' element={<Navigate to='/assets' replace />} />
      <Route path='/assets' element={<AssetsPage />} />
      <Route path='/categories' element={<CategoriesPage />} />
      <Route path='/locations' element={<LocationsPage />} />
      <Route path='/employees' element={<EmployeesPage />} />
    </Routes>
  </>);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App/>
    </BrowserRouter>
  </React.StrictMode>
);