import React, { StrictMode } from 'react'
// import {  } from 'react-dom/client'
import './index.css'
import ReactDom from 'react-dom/client'
import Phones from './Component/Phones.jsx';
import Main from './Component/Main.jsx';
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Phone from './Component/Phone.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Main />,
    children: [
      {
        path: "/phones",
        element: <Phones />,
        loader: () => fetch('http://localhost:3000/phones')
      },
      {
        path: '/phones/:id',
        element: <Phone></Phone>,
        loader: ({params}) => fetch(`http://localhost:3000/phones/${params.id}`)
      }
    ] 
  },
]);

ReactDom.createRoot(document.getElementById("root")).render(
  <React.StrictMode >
     <RouterProvider router={router}></RouterProvider>
  </React.StrictMode >
);
