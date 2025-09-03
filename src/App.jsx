import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import { Route, RouterProvider, Routes } from 'react-router-dom'

import { Outlet } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <div className="app">
      <div className="app-container">
        <Outlet />
      </div>
    </div>
  );
}

export default App;


