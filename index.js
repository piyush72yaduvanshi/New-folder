import express from "express";

const app = express();
app.get("/test", (req, res) => {
    res.send("Hello world!");
});
app.get("/user", (req, res) => {
    res.send("About page");
})
app.listen(3000, () => {
    console.log("Server listening on port 3000");
});