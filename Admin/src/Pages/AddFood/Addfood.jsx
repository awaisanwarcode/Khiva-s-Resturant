import axios from "axios";
import "./AddFood.css"
import { useState } from "react"
import { SideNavComp } from "../../Components/SlideNavBar/sidenav";
import { toast, ToastContainer } from "react-toastify";
import { HeaderComp } from "../Header/header";
import { sendData } from "../../Components/APICall/Apicall";
export const AddFoodComp = () => {
    let [image, setImage] = useState(false);
    let [productName, setProductname] = useState("");
    let [productCatagory, setProductcatagory] = useState("");
    let [productPrice, setProductprice] = useState("");
    let [productDesc, setProductdesc] = useState("");
    const formSubmission = (e) => {
        e.preventDefault();
        const clearFun = () => {
            setImage(false);
            setProductcatagory("");
            setProductdesc("");
            setProductname("");
            setProductprice("");
        }
        if (productCatagory === "" || productDesc === "" || productName === "" || productPrice === "") {
            toast.error("Fill the fields first")
        } else {
            let formData = new FormData();
            formData = {
                image,
                productName,
                productDesc,
                productCatagory,
                productPrice
            }
            sendData(formData);
            clearFun();
        }

    }
    return (
        <>
            {<HeaderComp />}
            <ToastContainer />
            <section className="side-nav-page-sec">
                {<SideNavComp />}
                <div className="form-div">
                    <form onSubmit={(e) => formSubmission(e)} encType="multipart/form-data">
                        <div className="formComp">
                            <p>Upload Image</p>
                            <label htmlFor="imgInp" id="imgLabel">
                                {(image)
                                    ?
                                    <img src={URL.createObjectURL(image)}></img>
                                    :
                                    <>
                                        <span className="round">📤</span>
                                        <input type="file" name="image" onChange={(e) => setImage(e.target.files[0])} id="imgInp" required></input>
                                        <p>Upload Image</p>
                                    </>
                                }
                            </label>
                        </div>
                        <div className="formComp">
                            <p>Product name</p>
                            <input value={productName} type="text" placeholder="Burger , Bread etc" onChange={(e) => setProductname(e.target.value)} required className="productInp"></input>
                        </div>
                        <div className="formComp">
                            <p>Product Description</p>
                            <textarea value={productDesc} type="text" placeholder="Enter description about the food item here.." onChange={(e) => setProductdesc(e.target.value)} required></textarea>
                        </div>
                        <div className="formComp shortInputs-div">
                            <span>
                                <p>Select Catagory</p>
                                <select value={productCatagory}
                                    onChange={(e) => setProductcatagory(e.target.value)}>
                                    <option>N/A</option>
                                    <option>Ice-cream</option>
                                    <option>Drink</option>
                                    <option>Burger</option>
                                    <option>Pizza</option>
                                    <option>Sandwich</option>
                                    <option>Cake</option>
                                    <option>Noodles</option>
                                    <option>Salad</option>
                                </select>
                            </span>
                            <span>
                                <p>Product Price</p>
                                <input value={productPrice} placeholder="$20" onChange={(e) => setProductprice(e.target.value)} type="number" required />
                            </span>
                        </div>
                        <div className="formComp">
                            <button>Add</button>
                        </div>
                    </form>
                </div>
            </section>
        </>
    )
}