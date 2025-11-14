import argon2 from "argon2";
import JWT from "jsonwebtoken";

export const idGenerater = async (coll) => {
    let storedArr = await coll.find().toArray();
    if (storedArr.length === 0) {
        let id = 1;
        return id;
    } else {
        let id = storedArr.length + 1;
        return id;
    }
}

export const accessTokenGen = ({ id, name, email }) => {
    let Accesstoken = JWT.sign({ id, name, email }, process.env.JWTKEY, {
        expiresIn: '3h'
    });
    return Accesstoken;
}

export const verifyAccessToken = (token) => {
    try {
        let data = JWT.verify(token, process.env.JWTKEY);
        return data;
    } catch (error) {
        let data = [];
        return data;
    }
}

export const registeration = async (req, res, coll, coll2) => {
    let [userExsist] = await coll.find({ name: req.body.name, email: req.body.email }).toArray();
    if (userExsist) {
        res.json({ success: false, message: "User already Exsist." })
    } else {
        let id = await idGenerater(coll);
        let hashPass = await argon2.hash(req.body.pass);
        await coll.insertOne({ id, name: req.body.name, email: req.body.email, password: hashPass, cartData: {} });
        let accessToken = accessTokenGen({ id, name: req.body.name, email: req.body.email });
        res.json({ success: true, message: "You got registered.", accessToken });
    }
}

export const loggingIn = async (req, res, coll) => {
    let [userExsist] = await coll.find({ email: req.body.email }).toArray();
    if (userExsist) {
        let userPass = req.body.pass;
        let verifiedUser = await argon2.verify(userExsist.password, userPass);
        if (!verifiedUser) {
            res.json({ success: false, message: "Invaild email or password" });
        } else {
            let accessToken = accessTokenGen({ id: userExsist.id, name: userExsist.name, email: req.body.email });
            res.json({ success: true, message: "You are log in now.", accessToken });
        }
    } else {
        res.json({ success: false, message: "User doesn't Exsist." })
    }
}

export const correctingSeries = async (coll) => {
    let items = await coll.find({}).toArray();
    for (let i = 0; i < items.length; i++) {
        await coll.updateOne({ name: items[i].name }, { $set: { id: String(i + 1) } })
    }
}
