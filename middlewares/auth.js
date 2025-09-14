const {getUser} = require('../service/auth')

async function restrictToLoggedInUserOnly(req,res,next) {
 const userUid = req.headers["authorization"];
    console.log(req.headers)
    if(!userUid) return res.redirect('/login');
    const token = userUid.split('Bearer')[1] // bearer 
    const user = getUser(token);

    if(!user) return res.redirect('/login');

    req.user = user;
    next();
}

async function chequeAuth(req,res,next) {
    const userUid = req.headers["authorization"]
    const token = userUid.split("Bearer ")[1]
   
    const user = getUser(token);

    req.user = user;
    next();
}

module.exports = {restrictToLoggedInUserOnly,chequeAuth }