import axios from "axios";
import { toast } from "react-toastify";
export const baseUrl = "http://localhost:3001";
export const Acc_token = JSON.parse(localStorage.getItem("token"));
//////////////////////////////////////////////////////////
export const cardSubfun = (selectedFood, selectedItemDetails, setSelectedItemDetails) => {
    let filteredArr = selectedItemDetails.filter((v, i) => v["itemId"] === selectedFood);
    if (filteredArr[0]) {
        if (filteredArr[0]["itemQuantity"] === 1) {
            selectedItemDetails.pop(filteredArr[0]);
            setSelectedItemDetails(selectedItemDetails);
        } else {
            filteredArr[0]["itemQuantity"] -= 1;
        }
    } else {
        toast.error("Food Item doesn't exsist in cart.");
    }
}
// ///////////////////////////
export const cardAddfun = (UserToken, filteredArr, selectedFood, selectedItemDetails, setSelectedItemDetails) => {
    if (UserToken === "") {
        toast.warn("Make sure that you are login");
    } else {
        filteredArr = selectedItemDetails.filter((v, i) => v["itemId"] === selectedFood);
        if (filteredArr[0]) {
            filteredArr[0]["itemQuantity"] += 1;
        } else {
            setSelectedItemDetails([
                ...selectedItemDetails, {
                    itemId: selectedFood,
                    itemQuantity: 1
                }]);
        }
    }
}
// ////////////////////////////////////////////////////////////
export const getAllFoodItems = (setAllitems) => {
    axios.get(`${baseUrl}/food/all`)
        .then((res) => {
            setAllitems(res.data.data);
        })
        .catch((err) => {
            toast.error("something went wrong.")
        })
}
// /////////////////////////////////////////////////////////////
export const sendData = (data) => {
    axios.post(`${baseUrl}/auth/user`, data)
        .then((res) => {
            if (res.data.success) {
                localStorage.setItem("token", JSON.stringify(res.data.accessToken));
                window.location.replace("/");
            } else {
                toast.error(res.data.message);
            }
        })
        .catch((err) => toast.error("Something went wrong , try again"));
}
// ///////////////////////////////////////////////////////////////
export const logOutFun = (path) => {
    axios.get(`${baseUrl}/${path}`, {
        headers: {
            "Acc_token": Acc_token
        }
    })
        .then((res) => {
            if (res.data.success) {
                localStorage.clear();
                toast.success(res.data.message);
                window.location.replace("/");
            } else {
                toast.error(res.data.message);
            }
        })
}
// ////////////////////////////////////////////////////
export const updateCart = (itemId, setCartData) => {
    axios.post(`${baseUrl}/updateCart`, { itemId, Acc_token })
        .then((res) => {
            if (res.data.success) {
                setCartData(res.data.data);
            } else {
                toast.error(res.data.message);
            }
        })
        .catch((err) => {
            toast.error("Error Occured");
        })
}
// ////////////////////////////////////////////////////
export const subCartData = (itemId, setCartData) => {
    axios.post(`${baseUrl}/item/reduce`, { itemId, Acc_token })
        .then((res) => {
            if (res.data.success) {
                setCartData(res.data.data);
            } else {
                toast.error(res.data.message);
            }
        })
        .catch((err) => {
            toast.error("Error Occured");
        })
}
// ///////////////////////////////////////////////////
export const getCartData = (setCartData) => {
    axios.get(`${baseUrl}/user/cart/data`, {
        headers: {
            "acc_token": Acc_token
        }
    })
        .then((res) => {
            if (res.data.data) {
                setCartData(res.data.data);
            } else {
                setCartData("")
            }
        })
        .catch((err) => {
            toast.error(err);
        })
}
// ///////////////////////////////////////////////////
export const getItemsDetails = (setAllitems, cartItemsIdx) => {
    axios.post(`${baseUrl}/cardItemDetails`, { idxs: cartItemsIdx, Acc_token })
        .then((res) => {
            if (res.data.data) {
                setAllitems(res.data.data)
            } else {
                toast.error(res.data.message);
                setAllitems("");
            }
        })
        .catch((err) => {
            toast.error("Error occured.");
        })
}

export const sendOrderData = (orderData) => {
    axios.post(`${baseUrl}/orderData`, { orderDta: orderData, Acc_token })
        .then((res) => {
            if (!res.data.success) {
                toast.error(res.data.message);
            }
        })
        .catch((err) => {
            toast.error("Error")
        })
}
// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
export const tempLogout = () => {
    localStorage.clear();
    window.location.replace("/")
}
// &^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
export const getUserorders = (setUserorders) => {
    axios.get(`${baseUrl}/user/order`, {
        headers: {
            "Acc_token": Acc_token
        }
    })
        .then((res) => {
            if (res.data.success) {
                setUserorders(res.data.orders);
            } else {
                toast.warning(res.data.message);
                setUserorders([]);
            }
        })
        .catch((err) => {
            toast.error("Error");
        })
}
// &^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
export const verifyOrder = (success, orderId) => {
    axios.post(`${baseUrl}/order/verify`, { success, orderId, Acc_token })
        .then((res) => {
            if (res.data.success) {
                window.location.href = "/payment/paid";
            } else {
                window.location.href = "/error";
            }
        })
        .catch((err) => {
            window.location.href = "/error";
        })
}

export const deleteUserOrder = (orderId, tag) => {
    axios.post(`${baseUrl}/user/order/del`, { orderId, tag, Acc_token })
        .then((res) => {
            if (!res.data.success) {
                toast.warning(res.data.message);
            }
        }).catch((err) => {
            toast.error("Error Occured");
        })
}
// Dumpy card numbers for stripe
// 4000 0566 5566 5556
// 4242 4242 4242 4242