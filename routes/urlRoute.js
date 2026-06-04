
const express=require("express")
const router=express.Router()
const {handleGenerateNewShortURL,handlegetAnalytics,getAllUrls}=require("../controller/urlController")
router.post("/",handleGenerateNewShortURL)
router.get("/analytics/:shortId",handlegetAnalytics)
router.get("/",getAllUrls)

module.exports=router