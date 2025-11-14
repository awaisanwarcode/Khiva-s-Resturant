import "./sidenav.css";
import { useState } from "react";
import { NavLink } from "react-router-dom"
export const SideNavComp = () => {
    let [showNavbar, setShownavcbar] = useState(false);
    return (
        <>
            <div className={(showNavbar) ? "sidebar visible" : "sidebar"}>
                <NavLink to="http://localhost:3000" target="_blank">🏠<p> Home</p></NavLink>
                <NavLink to="/">➕ <p>Add Items</p></NavLink>
                <NavLink to="/order/list">📃 <p>Orders</p></NavLink>
                <NavLink to="/food/list">🍔 <p>Food List</p></NavLink>
            </div>
            <div className="menuIcon" onClick={() => { setShownavcbar(!showNavbar) }}>
                &#9776;
            </div>
        </>
    )
}