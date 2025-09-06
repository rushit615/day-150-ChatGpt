async function authUser() {

    try{
        const token = req.cookies.token;
        if(!token){
            return res.status(401).json({
                message:"Unauthorized"
            })
        }
        const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY)
        req.userId = decoded.id
        next();

    }
    catch(err){

        return res.status(401).json({
            message:"Unauthorized"
        })
    }
}

module.exports = authUser;