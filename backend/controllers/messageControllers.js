const e = require("express");
const { text } = require("express");

let messages = [
    {
        id:1,
        text: "Hello, welcome the real chat application bootcamp ?",
        user: "Ritik",
        timestamp: new Date().toISOString(),
    },
    {
        id:2,
        text: "Hello, welcome the real chat application bootcamp ?",
        user: "Divya",
        timestamp: new Date().toISOString(),
    }
];


// Get all messages
const getAllMessages = (req, res)=>{
    try{
        res.json({
        success: true,
        count: messages.length,
        data: messages
    })
    } catch (error){
  res.status(500).json({
    success: false,
    messages: "Server Error",
    error: error.message

  })
}
}

//Post the message
const createMessage = (req, res)=>{
    try{
        const {text, user} = req.body;

        //validation
        if(!text || !user){
            return res.status(400).json({
                success: false,
                message: "Please provide text and user"
            })
        }

        // if validation is given
        const newMessage = {
            id: messages.length + 1,
            text,
            user,
            timestamp: new Date().toISOString(),
        };
        messages.push(newMessage);
        res.status(201).json({
            success: true,
            message: "Message created successfully",
            data: newMessage
        });
    }catch (error){
        res.status(500).json({
            success: false,
            messages: "Server Error",
            error: error.message
        })
    }
}

// delete message
const deleteMessage = (req, res) =>{
    try{
        messages=[];
        res.json({
            success: true,
            message: "All messages deleted successfully",
            data: messages,
        })

    }catch (error){
        res.staus(500).json({
            success: false,
            message: "Server Error",
            error: error.message
        })
    }
}

//adding newmessage
const addMessage = (messageData)=>{
    const newMessage = {
        id: messages.length+1,
        text: messageData.text,
        user: messageData.user,
        timestamp: new Date().toISOString(),
    };
    messages.push(newMessage);
    return newMessage;

}
module.exports = {
    getAllMessages,
    createMessage,
    deleteMessage,
    addMessage
    
}