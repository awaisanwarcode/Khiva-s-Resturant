import { home } from "../../Assets/assets"
import "./header.css"
export const HeaderComponent = () => {
    return(
        <>
        <div className="header-image-div">
            <img src={home}/>
        </div>
        <div className="header-words">
           <h1> Get your favourite food </h1>
           <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur modi optio quo, accusamus a itaque provident consequuntur nobis esse laboriosam, quidem rem delectus officiis ad deleniti sit corporis? Totam, vitae.</p>
           <button>View More</button>
        </div>
        </>
    )
}