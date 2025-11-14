import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import './index.css'
import { AddFoodComp } from './Pages/AddFood/Addfood.jsx';
import { FoodListComp } from './Pages/FoodList/Foodlist.jsx';
import { Orderlist } from './Pages/Orders/allOrder.jsx';
let allRoutes = createBrowserRouter([{
  path: "/",
  element: <AddFoodComp />
},
{
  path: "/food/list",
  element: <FoodListComp />
},
{
  path: "/order/list",
  element: <Orderlist />
}
])
createRoot(document.getElementById('root')).render(
  <RouterProvider router={allRoutes} />
)
export const baseUrl = "http://localhost:3001"
