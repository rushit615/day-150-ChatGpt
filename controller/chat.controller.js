async function chatController(){
 const {title} = req.body;   
 const user = req.user;

 const chat = await chatModel.create({
    user:user,
    title:title
 })
    res.status(201).json({
    message:"Chat Created Successfully",
    chat:{
        id:chat._id,
        title:chat.title,
        lastActivity:chat.lastActivity
        ,user:chat.user
    }
})
     
}module.exports = chatController;