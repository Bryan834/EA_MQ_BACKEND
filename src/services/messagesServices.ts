import mongoose from "mongoose";
import Message from '../models/messages';

class MessageService {

  async createMessage(sender: string, receiver: string, content: string, replyTo?: string) {
    const conversationId = [sender, receiver].sort().join('-');

    let message = await Message.create({
      sender,
      receiver,
      content,
      replyTo: replyTo || null,
      conversationId
    });

    message = await message.populate([
      { path: 'sender', select: 'username email' },
      { path: 'receiver', select: 'username email' },
      { path: 'replyTo', select: 'content' }
    ]);

    return message;
  }

  async getConversation(user1: string, user2: string) {
    const conversationId = [user1, user2].sort().join('-');
    return Message.find({ conversationId })
      .populate('sender', 'username email')
      .populate('receiver', 'username email')
      .populate('replyTo', 'content')
      .sort({ createdAt: 1 });
  }

  async getUserChats(userId: string) {
    const chats = await Message.aggregate([
      { 
        $match: {
          $or: [
            { sender: new mongoose.Types.ObjectId(userId) },
            { receiver: new mongoose.Types.ObjectId(userId) }
          ]
        }
      },
      { $sort: { createdAt: -1 } },
      { 
        $group: {
          _id: "$conversationId",
          lastMessage: { $first: "$$ROOT" }
        }
      }
    ]);

    return Message.populate(chats, [
      { path: "lastMessage.sender", select: "username" },
      { path: "lastMessage.receiver", select: "username" }
    ]);
  }

  async searchInConversation(user1: string, user2: string, query: string) {
    const conversationId = [user1, user2].sort().join('-');
    
    return Message.find({
      conversationId,
      content: { $regex: query, $options: "i" }
    })
    .populate('sender', 'username')
    .populate('receiver', 'username')
    .sort({ createdAt: 1 });
  }

  async getMessageById(id: string) {
    return Message.findById(id)
      .populate('sender', 'username email')
      .populate('receiver', 'username email')
      .populate('replyTo', 'content');
  }

  async updateMessage(id: string, newContent: string) {
    return Message.findByIdAndUpdate(
      id,
      { content: newContent, updatedAt: new Date() },
      { new: true }
    )
    .populate('sender', 'username')
    .populate('receiver', 'username');
  }
  

  async deleteMessage(id: string) {
    return Message.findByIdAndDelete(id);
  }

}

export default new MessageService();
