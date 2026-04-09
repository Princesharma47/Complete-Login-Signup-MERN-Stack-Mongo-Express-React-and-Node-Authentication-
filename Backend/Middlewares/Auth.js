const jwt = require("jsonwebtoken");    
const ensureAuthenticated = (req, res, next) => {
    const auth = req.headers.authorization;
    if(!auth){
        return res.status(401).json({ message: "Unauthorized", success:false });
    }
    try{
        const decodedToken = jwt.verify(auth, process.env.JWT_SECRET);  
        req.user = decodedToken;
        next();
    }catch(error){
        res.status(500).json({ message: "Internal server error", success:false });
    }
   
};

module.exports = ensureAuthenticated;