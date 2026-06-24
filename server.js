const express = require("express");
const cors = require("cors");

const db = require("./db");


const app = express();


app.use(cors());
app.use(express.json());


// Test API

app.get("/",(req,res)=>{

    res.send("HR Leave System Running");

});


// Apply Leave API

app.post("/apply-leave",(req,res)=>{


    const data = req.body;


    const sql = 
    "INSERT INTO leaves(employee_id,start_date,end_date,reason,status) VALUES(?,?,?,?,?)";


    db.query(
        sql,
        [
            data.employee_id,
            data.start_date,
            data.end_date,
            data.reason,
            "Pending"
        ],
        (err,result)=>{


            if(err)
            {
                res.send(err);
            }
            else
            {
                res.send("Leave Applied");
            }

        }
    );


});


app.listen(5000,()=>{

    console.log("Server Started");

});