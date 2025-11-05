import { Router } from 'express';
import { 
  sendMessage, 
  getConversation, 
  getOneMessage, 
  deleteMessage,
  getUserChats, 
  searchMessages, 
  updateMessage 
} from '../controller/messageController';

const router = Router();

// Rutas específicas primero
router.get('/chats/:userId', getUserChats);             // listado chats
router.get('/search/:user1/:user2', searchMessages);    // buscador
router.get('/message/:id', getOneMessage);              // obtener mensaje por id

// CRUD principal
router.post('/', sendMessage);                          // enviar o responder mensaje
router.get('/:user1/:user2', getConversation);          // historial entre usuarios
router.put('/:id', updateMessage);                      // editar mensaje
router.delete('/:id', deleteMessage);                   // eliminar mensaje

export default router;
