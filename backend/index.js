import express from "express";
import Routes from "./Router/Router.js";
import cors from "cors";
import path from "path";
const app = express();

// Serve uploads folder as public
app.use("/uploads", express.static(path.resolve("uploads")));
app.use("/Admin", express.static("Adminpicture"));
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(Routes);
app.listen(3001, () => {
    console.log("Alhumdulilah server get started.........");
});