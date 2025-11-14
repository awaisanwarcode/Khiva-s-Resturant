import { NavLink } from "react-router-dom";
import "./header.css";
import { useEffect, useState } from "react";
import { AdminPic, getAdminPic } from "../../Components/APICall/Apicall";
import { baseUrl } from "../../main";

export const HeaderComp = () => {
    let [imgSrc, setImagSrc] = useState("");
    let [PicUrl, setPicurl] = useState("");
    useEffect(() => {
        getAdminPic(setPicurl);
    }, []);
    return (
        <>
            <nav className="navBartop">
                <span className="logo-container">
                    <h2><NavLink to="http://localhost:3000">Khiva's</NavLink></h2>
                    <p>Admin Panel</p>
                </span>
                <label htmlFor="adminPic" className="adminPic">
                    {(AdminPic !== "")
                        ?
                        <img src={`${baseUrl}/Admin/${PicUrl}`} className=" picSelected" />
                        :
                        (imgSrc !== "")
                            ?
                            <img src={URL.createObjectURL(imgSrc)} className=" picSelected"></img>
                            :
                            <>
                                🤵
                            </>
                    }
                    <input name="image" type="file" id="adminPic" hidden onChange={(e) => { setImagSrc(e.target.files[0]); AdminPic(e.target.files[0]) }}></input>
                </label>
            </nav>
        </>
    )
}