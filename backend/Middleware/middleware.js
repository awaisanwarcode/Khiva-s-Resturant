import { verifyAccessToken } from "../Helper/helperFun.js";
export const authUser = (req, res, next) => {
    if (req.headers.acc_token !== undefined || req.body !== undefined) {
        let Acc_token = req.headers.acc_token || req.body.Acc_token;
        let userData = verifyAccessToken(Acc_token);
        if (!userData.id) {
            res.json({ success: false, message: "Un-Authorized attempt, Log in first." });
        } else {
            req.user = userData;
            next();
        }
    }
}