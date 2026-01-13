import { createSocketServer } from './socket.server.js';
import { socketAuth } from './socket.auth.js';
import { registerSocketHandlers } from './socket.handlers.js';

export function initSocket(server) {
	const io = createSocketServer(server);

	io.use(socketAuth);

	io.on('connection', (socket) => {
		registerSocketHandlers(socket);
	});

	return io;
}
