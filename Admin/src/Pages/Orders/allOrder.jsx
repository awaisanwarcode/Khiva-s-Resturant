import "./allOrder.css";
import { HeaderComp } from "../Header/header";
import { SideNavComp } from "../../Components/SlideNavBar/sidenav";
import { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import { changeStatus, deleteOrder, getAllOrder } from "../../Components/APICall/Apicall";
export const Orderlist = () => {
    let [allOrders, setAllorders] = useState([]);
    useEffect(() => {
        getAllOrder(setAllorders);
    }, []);
    return (
        <>
            {<HeaderComp />}
            <ToastContainer />
            <section className="side-nav-page-sec">
                {<SideNavComp />}
                <hr></hr>
                <div className="allOrderHeadCont">
                    {(allOrders)
                        ?
                        allOrders.map((v, i) => {
                            return (
                                <fieldset className="orderslist" key={i}>
                                    <legend><span className="parselImg">📦 . {i + 1}</span></legend>

                                    <div className="ItemsPlusQuantity">
                                        <span>
                                            {v.orderedItems.map((j, i) => {
                                                if (j.item) {
                                                    return (
                                                        <p key={i}> {j.item} x {j.quantity} , </p>
                                                    )
                                                }
                                            })}
                                        </span>
                                        <span className="addressSpan">
                                            <b className="userName">{v.userDetails.firstName} {v.userDetails.lastName}</b>
                                            <p className="street">{v.userDetails.street},</p>
                                            <p>{v.userDetails.city}, {v.userDetails.state}, {v.userDetails.country}, {v.userDetails.zipCode}</p>
                                            <p>{v.userDetails.phone}</p>
                                        </span>
                                        <span>
                                            {(v.tag === "")
                                                ?
                                                <></>
                                                :
                                                <>
                                                    <p><b>Order cancalled</b> , It's recommended to delete the order:</p>
                                                    <button className="delBtn" onClick={() => deleteOrder(v.orderId)} >Delete Order</button>
                                                </>
                                            }
                                        </span>
                                        <span>
                                            {(v.status === "Delivered")
                                                ?
                                                <button className="delBtn" onClick={() => deleteOrder(v.orderId)} >Delete Order</button>
                                                :
                                                <></>
                                            }
                                        </span>
                                    </div>
                                    <div className="totalAmount">
                                        items : {v.orderedItems.length - 1}
                                    </div>
                                    <div className="status">
                                        ${v.amount}
                                    </div>
                                    <div className="trackBtn">
                                        <select onChange={(e) => { changeStatus(v.orderId, e) }}>
                                            <option>Food Processing</option>
                                            {(v.status === "Out for delivery") ? <option selected>Out for delivery</option> : <option>Out for delivery</option>}
                                            {(v.status === "Delivered") ? <option selected>Delivered</option> : <option>Delivered</option>}
                                        </select>
                                    </div>
                                </fieldset>
                            )
                        })
                        :
                        <>
                            <h3>NO order found...</h3>
                        </>}
                </div>
            </section>
        </>
    )
}