import "./placeorder.css";
import "../Cart/cart.css";
import { FooterComponenet } from "../Footer-Component/footer"
import { NavbarComponent } from "../NavBar-Component/navbar"
import { useEffect, useState } from "react";
import { getAllFoodItems, getCartData, sendOrderData } from "../Functions/functions";
import { ToastContainer } from "react-toastify";
export const PlaceOrderComp = () => {
    let [allItems, setAllitems] = useState([]);
    let [cartData, setCartData] = useState([]);
    let SubTotal = JSON.parse(localStorage.getItem("SubTotal"));
    let filteredData = [];
    // Getting all Food Items
    useEffect(() => {
        getAllFoodItems(setAllitems);
    }, []);
    // Getting Cart Data
    useEffect(() => {
        getCartData(setCartData);
    }, [allItems]);
    // User Address Data:
    let [userAdd, setUserAdd] = useState({
        firstName: "",
        lastName: "",
        email: "",
        street: "",
        city: "",
        state: "",
        country: "",
        zipCode: "",
        phone: ""
    });
    //Compiling data to be send to database;
    allItems.map((v, i) => {
        if (cartData[String(i + 1)]) {
            let obj = {
                item: v.name,
                quantity: cartData[String(i + 1)]
            }
            filteredData.push(obj)
        }
    });

    filteredData.push({ SubTotal });
    // Updating User Address Data while the user write in input tags:
    const updateValue = (e) => {
        let name = e.target.name;
        let value = e.target.value;
        setUserAdd(data => ({ ...data, [name]: value }));
    }
    // Funcation that execute onn form submission;
    const formSubmitted = (e) => {
        e.preventDefault();
        let orderData = [userAdd, filteredData];
        sendOrderData(orderData);
        localStorage.removeItem("SubTotal");
        window.location.href = "/myOrders";
        clearFun();
    }
    // Function help to clear the input tags
    const clearFun = () => {
        setUserAdd({
            firstName: "",
            lastName: "",
            email: "",
            street: "",
            city: "",
            state: "",
            country: "",
            zipCode: "",
            phone: ""
        })
    }

    return (
        <>
            <ToastContainer />
            {<NavbarComponent />}
            <main>
                <section id="orderPageSec">
                    <div className="place-order-left-div">
                        <h2 className="place-order-left-div-h2">Address Details</h2>
                        <form className="place-order-form" onSubmit={(e) => formSubmitted(e)}>
                            <span className="shortInputs">
                                <input value={userAdd.firstName} onChange={(e) => updateValue(e)} name="firstName" type="text" placeholder="First name" required />
                                <input value={userAdd.lastName} onChange={(e) => updateValue(e)} name="lastName" type="text" placeholder="Last name" required />
                            </span>
                            <input value={userAdd.email} onChange={(e) => updateValue(e)} name="email" type="email" placeholder="Email" required />
                            <input value={userAdd.street} onChange={(e) => updateValue(e)} name="street" type="text" placeholder="Street" required />
                            <span className="shortInputs">
                                <input value={userAdd.city} onChange={(e) => updateValue(e)} name="city" type="text" placeholder="City" required />
                                <input value={userAdd.state} onChange={(e) => updateValue(e)} name="state" type="text" placeholder="State" required />
                            </span>
                            <span className="shortInputs">
                                <input value={userAdd.zipCode} onChange={(e) => updateValue(e)} name="zipCode" type="zip-code" placeholder="Zip-Code" required />
                                <input value={userAdd.country} onChange={(e) => updateValue(e)} name="country" type="text" placeholder="Country" required />
                            </span>
                            <input value={userAdd.phone} onChange={(e) => updateValue(e)} name="phone" type="number" placeholder="Phone" required />
                            <div className="paymentDiv">
                                <h3>Payment:</h3>
                                <p>Pay after recieving your order.</p>
                                <span className="CODCont">
                                    <p>Cash On Delivery (COD)</p>
                                </span>
                            </div>
                            <button type="submit" className="cardSubtotal-btn place-order-page-btn">Complete Order</button>
                        </form>
                    </div>
                    <div className="cardSubtotal place-order-subTotal-div">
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
                            {(SubTotal)
                                ?
                                <b>${SubTotal + 2}</b>
                                :
                                <b>$0</b>
                            }
                        </div>
                    </div>
                </section>
            </main>
            {<FooterComponenet />}
        </>
    )
}