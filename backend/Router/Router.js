import express from "express";
import * as contrFun from "../Controller/Controller.js";
const Routes = express.Router();
import multer from "multer";
import path from "path";
import { authUser } from "../Middleware/middleware.js";
// Food images storing engine
const storeImg = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.resolve("uploads"));
    },
    filename: (req, file, cb) => {
        let extName = path.extname(file.originalname);
        cb(null, `${Date.now()}${extName}`);
    }
})
// Admin Pictures storing Engine;
const storeAdminPic = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, path.resolve("Adminpicture"));
    },
    filename: (req, file, cb) => {
        let extName = path.extname(file.originalname);
        cb(null, `${Date.now()}${extName}`);
    }
})
// Starting Engines;
const upload = multer({ storage: storeImg });
const AdminPic = multer({ storage: storeAdminPic });
// Admin
Routes.post("/addFoodItem", upload.single("image"), contrFun.addedfoodData);
Routes.route("/getFoodItems").get(contrFun.getFoodItemFun);
Routes.get("/order/list", contrFun.allOrders);
Routes.post("/order/status", contrFun.changeOrderStatus);
Routes.route("/delFoodItem").post(contrFun.delFoodItemFun);
Routes.post("/admin/pic", AdminPic.single("image"), contrFun.AdminPic);
Routes.get("/admin/getPic", contrFun.getAdminpic);
Routes.post("/Admin/Order/del", contrFun.delOrderbyAdmin);
// Store
Routes.get("/food/all", contrFun.getAllFoodItems);
// User Authantication;
Routes.post("/auth/user", contrFun.userAuthFun);
Routes.get("/user/logout", authUser, contrFun.logout);
// Cart
Routes.post("/updateCart", authUser, contrFun.updateCart);
Routes.post("/item/reduce", authUser, contrFun.subCartData);
Routes.get("/user/cart/data", authUser, contrFun.getCartData);
Routes.post("/cardItemDetails", authUser, contrFun.getItemsDetails);
// Order
Routes.post("/orderData", authUser, contrFun.orderDataFun);
Routes.get("/user/order", authUser, contrFun.userOrders);
Routes.post("/user/order/del", authUser, contrFun.deleteUserOrder);


export default Routes;
