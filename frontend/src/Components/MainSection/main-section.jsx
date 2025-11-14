import { useEffect, useState } from "react"
import { baseUrl, getAllFoodItems, getCartData, subCartData, updateCart } from "../Functions/functions";
import "./main-section.css";
export const MainSecComp = () => {
    let [allItems, setAllitems] = useState([]);
    let [cartData, setCartData] = useState([""]);
    useEffect(() => {
        getAllFoodItems(setAllitems);
        getCartData(setCartData);
    }, []);
    return (
        <>
            <h2 className="mainSec_H2">Analyize, Choose & Add to cart.</h2>
            <section className="cardSec">
                {allItems.map((item, i) => {
                    return (
                        <div className="card" key={i}>
                            <span className="Img_Cont">
                                <img src={`${baseUrl}/uploads/${item.image}`}>
                                </img>
                                {(cartData[String(item.id)])
                                    ?
                                    <div className="count">
                                        <button className="counterBtn counterSub" onClick={() => { subCartData(item.id, setCartData) }}>-</button>
                                        <p>{cartData[String(item.id)]}</p>
                                        <button className="counterBtn counterAdd" onClick={() => { updateCart(item.id, setCartData) }}>+</button>
                                    </div>
                                    :
                                    <button className="AddBtn" onClick={() => { updateCart(item.id, setCartData) }} >+</button>
                                }
                            </span>
                            <div className="Item_Details">
                                <b className="ItemName">{item.name}</b>
                                <p className="ItemDesc">{item.description}</p>
                                <b className="ItemPrice">Price : ${item.price}</b>
                            </div>
                        </div>
                    )
                })}
            </section>
        </>
    )
}
