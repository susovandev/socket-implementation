import { getIO } from './socket.server';

export function emitToUser(userId, event, payload) {
	const io = getIO();
	io.to(`user:${userId}`).emit(event, payload);
}
