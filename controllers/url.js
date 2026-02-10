const shortId =  require("shortid");
const URL=require("../models/url");
async function handleUrlRequest(req, res) {
    const body=req.body;
    console.log(body);
    
    if (!body.url) {
        return res.status(400).json({error:"URL is required"});
    }
    
    const shortIdValue = shortId.generate();
    await URL.create({
        shortId: shortIdValue,
        redirectUrl:body.url,
        visithistory:[]
    });
    return res.status(201).json({shortUrl:`http://localhost:8000/${shortIdValue}`});
}
module.exports={handleUrlRequest};