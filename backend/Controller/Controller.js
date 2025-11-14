import fs from "fs";
import path from "path";
import { correctingSeries, idGenerater, loggingIn, registeration } from "../Helper/helperFun.js";
import { MongoClient } from "mongodb";
const client = new MongoClient(process.env.DB_ADD);
client.connect();
const db = client.db(process.env.DB_NAME);
const coll = db.collection(process.env.COLL_1);
const coll3 = db.collection(process.env.COLL_3);
const coll4 = db.collection(process.env.COLL_4);
const coll5 = db.collection(process.env.COLL_5);
////////// ******************** \\\\\\\\\\\\\\\\\\
export const addedfoodData = async (req, res) => {
    let image_filename = `${req.file.filename}`;
    let id = await idGenerater(coll);
    let foodItem = {
        id: id,
        name: req.body.productName,
        description: req.body.productDesc,
        catagory: req.body.productCatagory,
        price: req.body.productPrice,
        image: image_filename
    };
    await coll.insertOne(foodItem);
    res.json({ success: true, message: "Food item added successfully" });
}
///////////////////////////////////////////////////
export const getFoodItemFun = async (req, res) => {
    let storedfood = await coll.find().toArray();
    if (storedfood) {
        res.send(storedfood);
    } else {
        res.json({ fail: true })
    }
}
///////////////////////////////////////////////////
export const delFoodItemFun = async (req, res) => {
    const { itemId } = req.body;
    let [foodItem] = await coll.find({ id: itemId }).toArray();
    if (itemId && foodItem) {
        let picUrl = foodItem.image;
        let filePath = path.join("uploads");
        fs.unlinkSync(`${filePath}/${picUrl}`);
        await coll.deleteOne({ id: itemId });
        correctingSeries(coll);
        res.json({ success: true, message: "Food item deleted successfully" })
    } else {
        res.json({ success: false, message: "Something went wrong." });
    }
}
// ////////////////////////////////////////////////
export const getAllFoodItems = async (req, res) => {
    let allItems = await coll.find({}).toArray();
    res.json({ success: true, data: allItems });
}
// ////////////////////////////////////////////////
export const userAuthFun = (req, res) => {
    if (req.body.name) {
        registeration(req, res, coll3);
    } else {
        loggingIn(req, res, coll3)
    }
}
// ////////////////////////////////////////////////
export const logout = async (req, res) => {
    let user = req.user;
    if (user.id) {
        await coll3.deleteMany({ id: user.id, name: user.name, email: user.email });
        await coll4.deleteMany({ userId: user.id });
        res.json({ success: true, message: "User got log out successfully" });
    } else {
        res.json({ success: false, message: "Already log out" });
    }
}
// //////////////ADD UPDATION//////////////////////
export const updateCart = async (req, res) => {
    let itemId = req.body.itemId;
    let [userData] = await coll3.find({ id: req.user.id, name: req.user.name, email: req.user.email }).toArray();
    if (!itemId || !userData) {
        res.json({ success: false, message: "Make sure your are registered & login." });
    } else {
        let userCart = userData.cartData;
        if (!userCart || !userCart[itemId]) {
            userCart[itemId] = 1
        } else {
            userCart[itemId] += 1
        }
        await coll3.updateOne({ id: req.user.id, name: req.user.name, email: req.user.email }, { $set: { cartData: userCart } });
        let useCart = await coll3.find({ id: req.user.id, name: req.user.name, email: req.user.email }).toArray();
        res.json({ success: true, data: userCart });
    }
}
// ?????????????????????????????????????????????????
export const getCartData = async (req, res) => {
    let [userData] = await coll3.find({ id: req.user.id, name: req.user.name, email: req.user.email }).toArray();
    let userCart = userData.cartData;
    res.json({ success: true, data: userCart });
}
// *************************************************
export const subCartData = async (req, res) => {
    let itemId = req.body.itemId;
    let [userData] = await coll3.find({ id: req.user.id, name: req.user.name, email: req.user.email }).toArray();
    if (!itemId || !userData) {
        res.json({ success: false, message: "Make sure your are registered & login." });
    } else {
        let userCart = userData.cartData;
        if (!userCart || !userCart[itemId] === 0) {
            res.json({ success: false, message: "Item doesn't exsist in cart." });
        } else {
            userCart[itemId] -= 1
        }
        await coll3.updateOne({ id: req.user.id, name: req.user.name, email: req.user.email }, { $set: { cartData: userCart } });
        res.json({ success: true, data: userCart });
    }
}
// /////////////////////////////////////////////////
export const getItemsDetails = async (req, res) => {
    if (req.body.idxs) {
        let idxObj = req.body.idxs;
        let allItems = await coll.find({}).toArray();
        let filteredItem = [];
        allItems.map((v, i) => {
            if (idxObj[String(i + 1)]) {
                filteredItem.push(v);
            }
        });
        res.json({ success: true, data: filteredItem });
    } else {
        res.json({ success: false, message: "First add foodItems to cart." })
    }
}
// ?????????????????????????????????????????????????
export const orderDataFun = async (req, res) => {
    let { orderDta } = req.body;
    let userAdd = orderDta[0];
    let orderDetails = orderDta[1];
    let toatalAmount = orderDta[1][orderDta[1].length - 1].SubTotal;
    let orderId = await idGenerater(coll4);
    await coll4.insertOne({ userId: req.user.id, orderId, email: req.user.email, name: req.user.name, userDetails: userAdd, orderedItems: orderDetails, amount: toatalAmount, status: "Food Processing", tag: "" });
    await coll3.updateOne({ id: req.user.id, name: req.user.name, email: req.user.email }, { $set: { cartData: {} } });
    res.json({ success: true });
}
// #################################################
export const userOrders = async (req, res) => {
    let { id, name, email } = req.user;
    let userOrders = await coll4.find({ userId: id, name, email }).toArray();
    if (userOrders[0]) {
        res.json({ success: true, orders: userOrders });
    } else {
        res.json({ success: false, message: "User orders not found", orders: [] });
    }
}
// %%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
export const allOrders = async (req, res) => {
    try {
        let allOrders = await coll4.find({}).toArray();
        res.json({ success: true, orders: allOrders });
    } catch (error) {
        res.json({ success: false })
    }
}
// @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
export const changeOrderStatus = async (req, res) => {
    try {
        await coll4.updateOne({ orderId: req.body.orderId }, { $set: { status: req.body.status } })
        res.json({ success: true });
    } catch (error) {
        res.json({ success: false });
    }
}
// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
export const AdminPic = async (req, res) => {
    let image_filename = `${req.file.filename}`;
    let [Adminpicture] = await coll5.find().toArray();
    // let AdminPicUrl = Adminpicture.AdminPic;
    let filePath = path.join("Adminpicture");
    fs.unlinkSync(`${filePath}/${Adminpicture.AdminPic}`);
    await coll5.deleteMany({});
    await coll5.insertOne({ AdminPic: image_filename });
    res.json({ success: true });
}

export const getAdminpic = async (req, res) => {
    let [Adminpicture] = await coll5.find().toArray();
    let imageUrl = Adminpicture.AdminPic;
    res.json({ success: true, url: imageUrl });
}

export const deleteUserOrder = async (req, res) => {
    if (req.body.orderId && req.body.tag === "orderdeleted") {
        await coll4.deleteOne({ orderId: req.body.orderId });
        res.json({ success: true, message: "Order deleted successfully." });
    } else if (req.body.orderId && req.body.tag === "ordercancelled") {
        let [order] = await coll4.find({ orderId: req.body.orderId }).toArray();
        if (order.status !== "Food Processing") {
            res.json({ success: false, message: "Order status is changed from 'FOOD PROCESSING'" })
        } else {
            await coll4.updateOne({ orderId: req.body.orderId }, { $set: { tag: req.body.tag } });
            res.json({ success: true });
        }
    } else {
        res.json({ success: false, message: "Error Occured." });
    }
}

export const delOrderbyAdmin = async (req, res) => {
    await coll4.deleteOne({ orderId: req.body.orderId });
    res.json({ success: true, message: "Order deleted successfully." });
}
