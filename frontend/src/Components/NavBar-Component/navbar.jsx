import * as icon from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import "./navbar.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { logOutFun, tempLogout, Acc_token } from "../Functions/functions";
export const NavbarComponent = () => {
    let [showDropDown, setShowdropdown] = useState(false);
    let [logOutCard, setLogoutcard] = useState(false);
    let [showMenu, setShowmenu] = useState(false);
    const navigate = useNavigate();
    const hideDropDown = () => {
        setShowdropdown(false)
    }
    const hideMenu = () => {
        setShowmenu(false)
    }
    return (
        <>
            <nav>
                <span className={(logOutCard) ? "logOutCard logOutCardDown" : "logOutCard"}>
                    <span className="cancallogoutCard" onClick={() => setLogoutcard(false)}>
                        &times;
                    </span>
                    <p>Do you want to log out:</p>
                    <span>
                        <button onClick={() => { tempLogout(); setLogoutcard(false); }}>Temperorly</button>
                        <button onClick={() => { logOutFun("user/logout"); setLogoutcard(false); }}>Permanently</button>
                    </span>
                </span>
                <span className="logo">
                    <h2 onClick={() => navigate("/")} >Khiva.</h2>
                </span>
                <span className="tags">
                    <a href="/">home</a>
                    <a href="#menu" >menu</a>
                    <a href="#Contact">contact</a>
                </span>
                <span className="Action">
                    <a href="/cart"><FontAwesomeIcon icon={icon.faShoppingCart} className="icon" /></a>
                    {(Acc_token)
                        ?
                        <>
                            <FontAwesomeIcon icon={icon.faUser} className="profileicon" onClick={() => setShowdropdown(!showDropDown)} />
                            <ul className={(showDropDown) ? "dropDown smallDropdown" : "hidden"}>
                                <li onClick={() => { navigate("/myOrders"); hideDropDown() }}><FontAwesomeIcon icon={icon.faBagShopping} className="liIcons" />Orders</li>
                                <hr></hr>
                                <li onClick={() => { navigate("/login"); hideDropDown() }}><FontAwesomeIcon icon={icon.faArrowRightToBracket} className="liIcons" /> log In</li>
                                <hr></hr>
                                <li onClick={() => { setLogoutcard(true); hideDropDown() }}><FontAwesomeIcon icon={icon.faArrowRightFromBracket} className="liIcons logoutIcon" /> logOut</li>
                            </ul>
                        </>
                        :
                        <button onClick={() => navigate("/login")}>Sign Up</button>
                    }
                    <span onClick={() => setShowmenu(!showMenu)} id="menuIcon">
                        &#9776;
                    </span>
                    <ul className={(showMenu) ? "dropDown" : "hidden"}>
                        <li onClick={hideMenu}><a href="/" className="liIcons">home</a></li>
                        <hr></hr>
                        <li onClick={hideMenu}><a href="#Contact" className="liIcons">Contact</a></li>
                        <hr></hr>
                        <li onClick={hideMenu}><a href="#menu" className="liIcons">Menu</a></li>
                        <hr></hr>
                        <li onClick={hideMenu}><a href="/cart" className="liIcons">Cart</a></li>
                        <hr></hr>
                        <li onClick={() => { navigate("/myOrders"); hideMenu() }}>Orders</li>
                        <hr></hr>
                        <li onClick={() => { navigate("/login"); hideMenu() }}><a className="liIcons">SignUp</a></li>
                        <hr></hr>
                        <li onClick={() => { setLogoutcard(true); hideMenu() }}>log out</li>
                    </ul>
                </span>
            </nav >
        </>
    )
}
