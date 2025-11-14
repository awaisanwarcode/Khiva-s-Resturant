import "./login.css"
import { useState } from "react"
import { sendData } from "../../Components/Functions/functions";
import { ToastContainer } from "react-toastify";
import { NavbarComponent } from "../../Components/NavBar-Component/navbar";
import { FooterComponenet } from "../../Components/Footer-Component/footer";
export const LoginComponent = () => {
    let [currState, setCurrstate] = useState("Sign Up");
    let [userName, setUsername] = useState("");
    let [userEmail, setUseremail] = useState("");
    let [userPass, setUserpass] = useState("");
    const formsubmitted = (e) => {
        e.preventDefault();
        let data;
        (currState === "Sign Up") ?
            data = {
                name: userName,
                email: userEmail,
                pass: userPass
            }
            :
            data = {
                email: userEmail,
                pass: userPass
            }
        sendData(data);
    }
    return (
        <>
            <NavbarComponent />
            <ToastContainer />
            <div className="darkDiv">
                <form className="login-form" onSubmit={(e) => formsubmitted(e)}>
                    <h2 className="formName">{currState}</h2>
                    {(currState === "Log In")
                        ?
                        <></>
                        : <div className="inputDives">
                            <label>Enter your name : </label>
                            <input placeholder="User name" value={userName} onChange={(e) => setUsername(e.target.value)} type="text" required />
                        </div>
                    }
                    <div className="inputDives">
                        <label>Enter your Email :</label>
                        <input placeholder="example@gmail.com" value={userEmail} onChange={(e) => setUseremail(e.target.value)} type="email" required />
                    </div>
                    <div className="inputDives">
                        <label>Enter your password :</label>
                        <input placeholder="password@12.pk" value={userPass} onChange={(e) => setUserpass(e.target.value)} type="password" required />
                    </div>
                    <div className="inputDives">
                        <button type="submit">{currState === "Log In" ? "Log in" : "Create account"}</button>
                    </div>
                    <div className="inputDives check-box-Div">
                        {(currState === "Log In")
                            ?
                            <></>
                            :
                            <>
                                <input type="checkbox" required className="checkBox-input" />
                                <p>By countinuing, I agree terms & privacy policy of use.</p>
                            </>
                        }
                    </div>
                    <div className="inputDives">
                        {(currState === "Log In")
                            ?
                            <p className="page-change-para">Create new account ? <span onClick={() => setCurrstate("Sign Up")}>Click here</span></p>
                            :
                            <p className="page-change-para">Already have an account ?<span onClick={() => setCurrstate("Log In")}> Login here</span></p>
                        }
                    </div>
                </form>
            </div>
            <FooterComponenet />
        </>
    )
}
