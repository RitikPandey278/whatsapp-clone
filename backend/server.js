const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http=require('http');
const {Server}=require('socket.io');
const {addMessage}=require('./controllers/messageControllers');
const { text } = require('stream/consumers');
const { timeStamp } = require('console');




// dotenv in our server.js
dotenv.config();

const app = express();
const server= http.createServer(app);
const io=new Server(server,{
    cors:{
        origin:"*",
        methods:["GET","POST"]
    }
})
const PORT = process.env.PORT || 5000;




//Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static('public'));


//Routes is server file
app.use('/api/messages',require('./routes/messagesRoutes'));

//root route
app.get('/',(req,res)=>{
    res.send({
        message : 'Welcome to the Chat Application API',
        version: '1.0.0',
        endpoints:{
            getMessages: 'GET /api/messages',
            createMessage: 'POST /api/messages',
            deleteMessage: 'DELETE /api/messages',
            tetsClient: 'GET /index.html'
        }
    });
})
//socket connection in backend
io.on('connection',(socket)=>{
    console.log("User socket id is :", socket.id);

    //connect functionily by server
    socket.emit('message',{
        user:  "System",
        text: "Welcome to the chat application",
        timestamp: new Date().toISOString() 
    })
    socket.broadcast.emit('message',{
        user:"System",
        text:'A new user joined the chat',
        timestamp: new Date().toISOString()
    })


    //disconnect functionaly by server
    socket.on('disconnect',()=>{
        console.log("User disconnect",socket.id)
        io.emit('message',{
            user:'System',
            text: 'A user left the chat',
            timeStamp: new Date().toISOString()
        });
    });

    //typing functionality in backend

    socket.on('typing',(data)=>{
        socket.broadcast.emit('userTyping', data);
    })


// send and recieve message

socket.on("sendMessage",(data)=>{
    const newMessage=addMessage(data);

    io.emit('receiveMessage',newMessage);
});

});


// Error handling middleware
app.use((req , res)=>{
    res.status(404).json({
        success: false,
        message: "Route not found"

    })
})
app.use((err, req, res, next)=>{
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: "Smething went wrong",
        error: err.message
    })
})

server .listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})