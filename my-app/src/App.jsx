import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from "./Component/Layout/Layout"
import Home from "./Component/Home/Home"



export default function App() {
let routers = createBrowserRouter([
    {path:"",element:<Layout/>, children:[
    {index:true,element:<Home/>}
    ]}
])

  return <>
  <RouterProvider router={routers}></RouterProvider>
  
  </>
}
