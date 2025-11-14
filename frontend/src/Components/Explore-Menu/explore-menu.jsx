import { explorMenu } from "../../Assets/assets"
import "./explore-menu.css"
export const ExploreMenu = () => {
    return (
        <>
            <div id="menu" className="explore-menu-container">
                <h2 className="explore-menu-h2">
                    Explore our menu
                </h2>
                <p className="explore-menu-para" >
                    Here are the items that represent our diverse menu.You will found these catagory food items in our resturant.For your favourite among them please review the food items below;
                </p>
                <div className="explore-menu-div">
                    {explorMenu.map((item, index) => {
                        return (
                            <div key={index} className="explore-menu-content-container">
                                <span>
                                    <img src={item.image} />
                                </span>
                                <p className="explore-menu-catagory">
                                    {item.catagory}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </div>
            <hr className="horizantalLine"></hr>
        </>
    )
}