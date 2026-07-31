require("./Models/connection");

const stddb = require("./Models/student");
const express = require("express");
const bodyparser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(bodyparser.json());
app.use(cors());

//// Create
app.post("/insert", (req, res) => {
    stddb.create(req.body).then(() => {
        res.send("Data inserted");
    });
});

//// Fetch
app.get("/fetch", (req, res) => {
    stddb.find().then((resp) => {
        res.send(resp);
    });
});

//// Delete
app.delete("/delete/:id", (req, res) => {
    stddb.findByIdAndDelete(req.params.id).then(() => {
        res.send("Data deleted");
    });
});

//// Update
app.put("/update/:id", (req, res) => {
    stddb.findByIdAndUpdate(req.params.id ,req.body).then(() => {
        res.send("Data updated");
    })
});



app.listen(2000);