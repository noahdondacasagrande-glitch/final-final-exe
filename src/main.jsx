import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'
import App from './App.jsx'
import Redesociais from './page/Sociais.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
  },
  {
    path: "/redesociais",
    element: <Redesociais/>,
  },

]);

createRoot(document.getElementById('root')).render(
 <RouterProvider router={router} />,
)
