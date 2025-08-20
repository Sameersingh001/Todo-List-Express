import express from "express";
import router from "./routes/routes.js"; // adjust path as needed

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set("view engine", "ejs")

app.use("/", router);

app.listen(3000, () => console.log("Server running on port", 3000));