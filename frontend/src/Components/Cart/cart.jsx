import "./cart.css";
import { NavbarComponent } from "../NavBar-Component/navbar.jsx";
import { FooterComponenet } from "../Footer-Component/footer.jsx";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { baseUrl, getAllFoodItems, getCartData, subCartData, updateCart } from "../Functions/functions.jsx";
export const CartComponent = () => {
    let [cartItems, setCartItems] = useState([]);
    let [foodList, setFoodList] = useState([]);
    let navigate = useNavigate();
    useEffect(() => {
        getCartData(setCartItems);
    }, []);
    useEffect(() => {
        getAllFoodItems(setFoodList);
    }, [cartItems]);
    let SubTotal = 0;
    return (
        <>
            <NavbarComponent />
            <main>
                <section className="cartSec">
                    <table className="items-table">
                        <thead>
                            <tr>
                                <th>Items</th>
                                <th>Title</th>
                                <th>Price</th>
                                <th>Quantity</th>
                                <th>Total</th>
                                <th className="action">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {(foodList[0])
                                ?
                                foodList.map((v, i) => {
                                    if (cartItems[String(i + 1)]) {
                                        return (
                                            <tr key={i}>
                                                <td><img src={baseUrl + "/uploads/" + v.image} /></td>
                                                <td>{v.name}</td>
                                                <td>${v.price}</td>
                                                <td>{cartItems[i + 1]}</td>
                                                <td>${cartItems[i + 1] * v.price}</td>
                                                <td className="action">
                                                    <div className="count tableCounter">
                                                        <button className="counterBtn counterSub tableBtn" onClick={() => { subCartData(v.id, setCartItems) }}>-</button>
                                                        <button className="counterBtn counterAdd tableBtn" onClick={() => { updateCart(v.id, setCartItems) }}>+</button>
                                                    </div>
                                                </td>
                                                <td className="hidden">{SubTotal = SubTotal + (cartItems[i + 1] * v.price)}</td>
                                            </tr>
                                        )
                                    }
                                })
                                :
                                <></>
                            }
                        </tbody>

                    </table>
                    <div className="cartLargeDiv">
                        <div className="cardSubtotal">
                            <h2>Card Totals</h2>
                            <div className="cardSubtotal-dives">
                                <p>SubTotal</p>
                                <p>${SubTotal}</p>
                            </div>
                            <hr></hr>
                            <div className="cardSubtotal-dives">
                                <p>Delivery Fee</p>
                                <p>$2</p>
                            </div>
                            <hr></hr>
                            <div className="cardSubtotal-dives">
                                <b>Total</b>
                                {(cartItems)
                                    ?
                                    <b>${SubTotal + 2}</b>
                                    :
                                    <b>$0</b>}
                            </div>
                            <button className="cardSubtotal-btn" onClick={() => { (SubTotal <= 2) ? navigate("/cart") : navigate("/orders") }}>Proceed to Checkout</button>
                        </div>
                        {localStorage.setItem("SubTotal", JSON.stringify(SubTotal))}
                        <div className="PromoCode-div">
                            <p>If you have any promo code, enter it here.</p>
                            <span>
                                <input type="text" placeholder="Promocode"></input>
                                <button onClick={() => {alert("Promocode not found.")}}>Submit</button>
                            </span>
                        </div>
                    </div>
                </section>
            </main>
            <FooterComponenet />
        </>
    )
}