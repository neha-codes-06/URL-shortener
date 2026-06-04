const express=require("express")
const route=express.Router()
const app=express()
const URL=require("./models/urlModels")
const path=require("path")

app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.set("view engine","ejs")
app.set("views",path.resolve("./views"))
const router=require("./routes/urlRoute")
const staticRoute=require("./routes/staticRouter")
app.use("/url",router)
app.use("/",staticRoute)

    
app.get("/:shortId",async(req,res)=>{
    const shortId=req.params.shortId;
    const entry=await URL.findOneAndUpdate({
        shortId


    },{$push:{
        visitHistory:{
            timestamp:Date.now()
        },
    }})
    res.redirect(entry.redirectUrl)

})


const {connectToMongoDB}=require("./connection/connect")
connectToMongoDB("mongodb://127.0.0.1:27017/short-url")
.then(()=>{
    console.log("Connected to MongoDB")
})
.catch((err)=>{
    console.log("Error")
})

const port=4000
app.listen(port,()=>{
    console.log("Server is running at port",port)
})