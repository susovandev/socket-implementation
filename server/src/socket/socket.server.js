import { Server } from 'socket.io';

let io;

export function createSocketServer(httpServer) {
	io = new Server(httpServer, {
		cors: {
			origin: '*',
			methods: ['GET', 'POST'],
		},
	});

	return io;
}

export function getIO() {
	if (!io) throw new Error('Socket.IO not initialized');
	return io;
}
