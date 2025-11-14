import { useEffect, useState } from "react";
import "./myorder.css";
import { deleteUserOrder, getUserorders } from "../Functions/functions";
import { NavbarComponent } from "../NavBar-Component/navbar";
import { FooterComponenet } from "../Footer-Component/footer";
export const UserOrderPage = () => {
    let [userOrders, setUserorders] = useState([]);
    useEffect(() => {
        getUserorders(setUserorders);
    }, []);
    return (
        <>
            <header>
                <NavbarComponent />
            </header>
            <main>
                <section>
                    <div className="myOrdersfirstDiv">
                        <h1 className="myOrders">
                            My Orders
                        </h1>
                        <div className="trackBtn">
                            <button onClick={() => { window.location.reload() }}>Track Orders</button>
                        </div>
                    </div>
                    <h4 className="note">YOU CAN CANCEL THE ORDER BEFORE IT CHANGE TO STATE OTHER THAN "FOOD PROCESSING".</h4>
                    <div className="ordersheadContainer">
                        {
                            (userOrders[0])
                                ?
                                userOrders.map((v, i) => {
                                    if (v.tag !== "ordercancelled") {
                                        return (
                                            <fieldset className="orderContainer" key={i}>
                                                {/* <img></img> */}
                                                <legend> <span className="parselImg">📦 . {i + 1}</span></legend>
                                                <div className="ItemsPlusQuantity">
                                                    {v.orderedItems.map((j, i) => {
                                                        if (j.item) {
                                                            return (
                                                                <p key={i}> {j.item} x {j.quantity} , </p>
                                                            )
                                                        }
                                                    })}
                                                </div>
                                                <div className="totalAmount">
                                                    ${v.amount}
                                                </div>
                                                <div className="status">
                                                    <p className="dot">&#x25cf;</p>
                                                    <p>{v.status}</p>
                                                </div>
                                                {v.status === "Food Processing"
                                                    ?
                                                    <div className="cancelDiv" title="Cancel the Order" onClick={() => { deleteUserOrder(v.orderId, "ordercancelled"); window.location.reload() }}>
                                                        Cancel
                                                    </div>
                                                    :
                                                    (v.status === "Delivered")
                                                        ?
                                                        <div className="removeDiv" title="Delete" onClick={() => { deleteUserOrder(v.orderId, "orderdeleted"); window.location.reload() }}>
                                                            &times;
                                                        </div>
                                                        :
                                                        <></>
                                                }
                                            </fieldset>
                                        )
                                    }
                                })
                                :
                                <p>You have no orders history.</p>
                        }
                    </div>
                </section>
            </main>
            <FooterComponenet />
        </>
    )
}