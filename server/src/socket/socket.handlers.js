import { SOCKET_EVENTS } from './socket.events.js';

export function registerSocketHandlers(socket) {
	const userId = socket.data.user.id;

	// Join user room
	socket.join(`user:${userId}`);

	socket.on(SOCKET_EVENTS.DISCONNECT, () => {
		console.log(`User disconnected: ${userId}`);
	});
}
