const express = require('express');
const router = express.Router();

const {
    getAllMessages,
    createMessage,
    deleteMessage

}=require('../controllers/messageControllers')


//route to get all messages
router.get('/', getAllMessages);

//route to create a message
router.post('/', createMessage);


//route to delete a message
router.delete('/', deleteMessage);

module.exports = router;