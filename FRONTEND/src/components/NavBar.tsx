import React from 'react';
import { Link, NavLink } from 'react-router-dom';
export const NavBar: React.FC = () => (
  <nav className='navbar navbar-expand-lg mb-4'>
    <div className='container'>
      <Link className='navbar-brand fw-bold' to='/'>Imovina</Link>
      <div className='collapse navbar-collapse show'>
        <ul className='navbar-nav me-auto mb-2 mb-lg-0'>
          <li className='nav-item'><NavLink className='nav-link' to='/assets'>Imovina</NavLink></li>
          <li className='nav-item'><NavLink className='nav-link' to='/categories'>Kategorije</NavLink></li>
          <li className='nav-item'><NavLink className='nav-link' to='/locations'>Lokacije</NavLink></li>
          <li className='nav-item'><NavLink className='nav-link' to='/employees'>Zaposlenici</NavLink></li>
        </ul>
      </div>
    </div>
  </nav>
);