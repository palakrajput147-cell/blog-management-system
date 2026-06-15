import{createBrowserRouter, RouterProvider } from "react-router-dom"
import Signup from "./components/Signup";
import Home from "./components/Home";
import Login from "./components/Login";
import Layout from "./components/Layout";
import Common from "./components/common";
import Blog from "./components/Blog";
import Createblog from "./components/Createblog";
import Editblog from "./components/Editblog";
import Myblogs from "./components/Myblogs";


const router = createBrowserRouter([

{path:"/",
  element:<Layout/>,

  children:[
   { path: "/", element: <Signup /> },
   { path: "/login", element: <Login/> },
  ]
},
{path:"/",
  element:<Common/>,
  children:[

   { path: "home", element: <Home /> },
   { path: "blogs", element: <Blog /> },
    { path: "createblogs", element: <Createblog/> },
      { path: "blogs/editblog/:id", element: <Editblog/> },
      { path: "myblogs", element: <Myblogs/>}
  ]},

]);
function App () {

  return (
    <>
   < RouterProvider router ={router}/>
   </>
  )
}

export default App