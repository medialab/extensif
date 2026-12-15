import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter, 
  RouterProvider
} from 'react-router';

import './index.scss'
import App from './App.jsx'
import About from './About.jsx'

let router = createBrowserRouter([
  {
    path: '/',
    Component: App
  },
  {
    path: '/about',
    Component: About
  }
]);

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <App />
  // </StrictMode>,
  <RouterProvider router={router} />
)
