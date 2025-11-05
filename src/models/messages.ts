import mongoose, { Schema, model, Types } from 'mongoose';

export interface IMessage {
  _id: Types.ObjectId;
  sender: Types.ObjectId; 
  receiver: Types.ObjectId; 
  content: string; 
  conversationId: string; 
  replyTo?: Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

const messageSchema = new Schema<IMessage>({
  sender: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  receiver: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  conversationId: { type: String, required: true }, 
  replyTo: { type: Schema.Types.ObjectId, ref: 'Message', default: null }
}, {
  timestamps: true,
  versionKey: false
});

export const Message = model<IMessage>('Message', messageSchema);
export default Message;
