import Conversation from '../models/Conversations.js';
import User from '../models/User.js';
import Message from '../models/Message.js';

export const createConversation = async (req, res) => {
    try{

        const {participants} = req.body;
        const users = await User.findOne({username:{$in:participants}});

        if(users.length != participants.length){
            return res.status(404).json({message: 'One or more usre found'});
        }

        const participantId = users.map(user=>user._id)

        const conversation = new Conversation({participants:participantId});
        await conversation.save();
        res.status(201).json(conversation);

    }catch(err){
        res.status(500).json({message: err.message});
    }
};

export const getConversationByUser = async (req, res) => {
    try{
        const userId = req.user._id;
        const conversations = await Conversation.find({participants:userId});

        res.status(200).json(conversations);

    }catch(err){
        res.status(500).json({message:err.message});
    }
};

//conversationId = 1234
//localhost:5000/api/conversation/get-message/1234
export const getMessageByConversation = async (req, res) => {
    const {conversationId} = req.params;
    try{
        const messages = await Message.find({conversation:conversationId}).populate('sender','username');
        res.status(200).json(messages);

    }catch{
        res.status(500).json({message:err.message});
    }
}