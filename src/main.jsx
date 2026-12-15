// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createHashRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import './index.scss'
import App from './App.jsx'
import About from './About.jsx'

let router = createHashRouter([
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
