const {nanoid} = require('nanoid')
const URL = require('../models/url')

async function generateNewShortURL(req,res) {
    const body = req.body;
    if(!body.url) return res.status(404).json({error:'url is required'})
    const shortId = nanoid(18);
    await URL.create({
        shortId: shortId,
        redirectURL: body.url,
        VisitHistory: [],
        createdBy : req.user._id
    })
    return res.render('home',{
        id:shortId
    })
    // return res.json({ id:shortId});
}

async function getAnalytics(req,res) {
    const shortId = req.params.shortId;
    const result = await URL.findOne({shortId})
    return res.json({
        totalClicks:result.VisitHistory.length,
        analytics:result.VisitHistory})
}

module.exports = {
    generateNewShortURL,
    getAnalytics
}