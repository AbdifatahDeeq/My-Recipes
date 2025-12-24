import React from 'react'

import { Nav } from './Componnets/Nav';
import { Outlet } from 'react-router-dom';

const App = () => {
  return (
    <div>
      <div className="space-x-2">
        <Nav />
      </div>
      <div className="flex-1 space-x-1">
        <Outlet />
      </div>
    </div>
  );
}

export default App;
