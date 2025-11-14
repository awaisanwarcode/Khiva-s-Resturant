import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ErrorPage } from './Pages/Error/error';
import { CartComponent } from './Components/Cart/cart';
import { PlaceOrderComp } from './Components/PlaceOrder/placeorder.jsx';
import { UserOrderPage } from './Components/MYOrders/myorder';
import { LoginComponent } from './Pages/Login-Component/login.jsx';

const root = ReactDOM.createRoot(document.getElementById('root'));
const allRoutes = createBrowserRouter([
  {
    path: "/",
    element: <App />
  },
  {
    path: "/orders",
    element: <PlaceOrderComp />
  },
  {
    path: "*",
    element: <ErrorPage />
  },
  {
    path: "/cart",
    element: <CartComponent />
  },
  {
    path: "/myOrders",
    element: <UserOrderPage />
  },
  {
    path: "/login",
    element: <LoginComponent />
  }
])

root.render(
  <React.StrictMode>
    <RouterProvider router={allRoutes} />
  </React.StrictMode>

);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
