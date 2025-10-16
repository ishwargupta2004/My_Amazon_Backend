import express from 'express'
import cors from 'cors';
import bodyParser from 'express'
import connectDb from "./config/database.js";


import AllRoutes from "./Routes/AllRoutes.js"

const port = process.env.PORT;
const app = express();
connectDb();


app.use(bodyParser.json())

app.use(cors({
  origin:true,
  methods:[ "GET","POST","PUT","DELETE"],
  credentials:true
}))

// home testing route
app.get('/',(req,res)=>res.json({messge:'This is home route'}))

app.use(AllRoutes);


app.listen(port,()=>console.log(`Server is running on port`))