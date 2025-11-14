import "./Foodlist.css";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify"
import { SideNavComp } from "../../Components/SlideNavBar/sidenav"
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { HeaderComp } from "../Header/header";
import { getFoodItems } from "../../Components/APICall/Apicall";
import { baseUrl } from "../../main";
export const FoodListComp = () => {
    let [storedFood, setStoredfood] = useState([])
    useEffect(() => {
        getFoodItems(setStoredfood)
    }, [])
    return (
        <>
            {<HeaderComp />}
            <ToastContainer />
            <section className="side-nav-page-sec">
                {<SideNavComp />}
                <hr></hr>
                <div className="head-div">
                    <h2>List of Resturant Menu Items : </h2>
                    <table>
                        <thead className="item-details-container">
                            <tr className="thtr">
                                <th><span>Image</span></th>
                                <th><span>Name</span></th>
                                <th className="CataRow"><span>Catagory</span></th>
                                <th><span>Price</span></th>
                                <th className="smallcont"><span>Remove</span></th>
                            </tr>
                        </thead>
                        <tbody className="item-details-container">
                            {(storedFood[0])
                                ?
                                storedFood.map((v, i) => {
                                    return (
                                        <tr key={i}>
                                            <td><img className="food-list-row" src={`${baseUrl}/uploads/${v.image}`}></img></td>
                                            <td><span className="food-list-row">{v.name}</span></td>
                                            <td className="CataRow"><span className="food-list-row">{v.catagory}</span></td>
                                            <td><span className="food-list-row">${v.price}</span></td>
                                            <td className="smallcont"><span className="food-list-row cross" onClick={(e) => delFun(e, v.id, v.image)} >&times;</span></td>
                                        </tr>
                                    )
                                })
                                :
                                <></>
                            }
                        </tbody>
                    </table>
                </div>
            </section>
        </>
    )
}

const delFun = (e, itemId, imgUrl) => {
    const obj = { itemId, imgUrl }
    axios.post(`${baseUrl}/delFoodItem`, obj).then((res) => {
        if (res.data.success) {
            toast.success(res.data.message);
            e.target.parentElement.parentElement.style.display = "none";
        } else {
            toast.error(res.data.message);
        }
    })
}