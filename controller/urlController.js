const {nanoid}=require("nanoid")
const URL=require("../models/urlModels")


async function handleGenerateNewShortURL(req,res){
    const body=req.body
    if(!body.url) return res.status(400).json({error:"URL is required"})
    const shortId=nanoid(8)
    await URL.create({
        shortId:shortId,
        redirectUrl:body.url,
        visitHistory:[],
    })
    return res.render("home",
        {id:shortId}
    )
   

}
async function handlegetAnalytics(req,res){
    const shortId=req.params.shortId
    const result=await URL.findOne({shortId})
    res.json({totalClicks:result.visitHistory.length,
        analytics:result.visitHistory,})
}

async function getAllUrls(req,res){
    const urls=await URL.find({})
    res.json(urls)
}
module.exports={
    handleGenerateNewShortURL,
    handlegetAnalytics,
    getAllUrls,
}



