import { toast } from "react-toastify";
import { baseUrl } from "../../main";
import axios from "axios";


export const sendData = (data) => {
    axios.post(`${baseUrl}/addFoodItem`, data, {
        headers: { "Content-Type": "multipart/form-data" }
    }).then((res) => {
        if (res.data.success) {
            toast.success(res.data.message);
        } else {
            toast.error(res.data.message);
        }
    }).catch((error) => toast.error("something went wrong"))
}

export const getFoodItems = (setStoredfood) => {
    axios.get(`${baseUrl}/getFoodItems`)
        .then((res) => {
            if (res.data.fail) {
                toast.error("Something went wrong...")
            } else {
                setStoredfood(res.data);
            }
        })
}

export const getAllOrder = async (setAllorders) => {
    await axios.get(`${baseUrl}/order/list`)
        .then((res) => {
            if (res.data.success) {
                setAllorders(res.data.orders);
            } else {
                toast.error("Error");
            }
        })
}

export const changeStatus = async (orderId, e) => {
    await axios.post(`${baseUrl}/order/status`, { orderId, status: e.target.value })
        .then((res) => {
            if (res.data.success) {
                console.log(res.data);
            } else {
                toast.error("Error");
            }
        })
}

export const deleteOrder = (orderId) => {
    axios.post(`${baseUrl}/Admin/Order/del`, { orderId })
        .then((res) => {
            window.location.reload();
        })
        .catch((err) => {
            console.log("Error");
        })
}

export const AdminPic = (image) => {
    let formData = new FormData();
    formData = {
        image
    }
    axios.post(`${baseUrl}/admin/pic`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
    }).then((res) => {
        toast.success("Picture Uploded Successfully ✔");
        window.location.reload();
    }).catch((err) => {
        toast.error("Something went wrong");
    })
}

export const getAdminPic = async (setPicurl) => {
    axios.get(`${baseUrl}/admin/getPic`)
        .then((res) => {
            let url = res.data.url
            setPicurl(url);
        })
        .catch((err) => {
            toast.error("Something went wrong");
        })
}