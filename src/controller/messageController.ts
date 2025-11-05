// src/controllers/message.controller.ts
import { Request, Response } from 'express';
import MessageService from '../services/messagesServices';

export const sendMessage = async (req: Request, res: Response) => {
  try {
    const { sender, receiver, content, replyTo } = req.body;

    const message = await MessageService.createMessage(sender, receiver, content, replyTo);
    res.status(201).json(message);

  } catch (error) {
    res.status(500).json({ msg: 'Error al enviar mensaje', error });
  }
};

export const getConversation = async (req: Request, res: Response) => {
  try {
    const { user1, user2 } = req.params;
    const messages = await MessageService.getConversation(user1, user2);
    res.json(messages);

  } catch (error) {
    res.status(500).json({ msg: 'Error al obtener conversación', error });
  }
};

export const getOneMessage = async (req: Request, res: Response) => {
  try {
    const msg = await MessageService.getMessageById(req.params.id);
    res.json(msg);

  } catch (error) {
    res.status(500).json({ msg: 'Error al obtener mensaje', error });
  }
};

export const deleteMessage = async (req: Request, res: Response) => {
  try {
    await MessageService.deleteMessage(req.params.id);
    res.json({ msg: 'Mensaje eliminado' });

  } catch (error) {
    res.status(500).json({ msg: 'Error al eliminar mensaje', error });
  }
};

export const getUserChats = async (req: Request, res: Response) => {
    res.json(await MessageService.getUserChats(req.params.userId));
};
  
export const searchMessages = async (req: Request, res: Response) => {
    const { user1, user2 } = req.params;
    const { q } = req.query;
    res.json(await MessageService.searchInConversation(user1, user2, q as string));
};
  
export const updateMessage = async (req: Request, res: Response) => {
    try {
      const { content } = req.body;
      const { id } = req.params;
  
      if (!content) return res.status(400).json({ message: "Content is required" });
  
      const updated = await MessageService.updateMessage(id, content);
      res.json(updated);
  
    } catch (error) {
      res.status(500).json({ message: "Error updating message", error });
    }
};
  