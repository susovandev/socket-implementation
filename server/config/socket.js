import { Server } from 'socket.io';

export default function initSocket(server) {
	const io = new Server(server, {
		cors: {
			origin: '*',
			methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
		},
	});

	io.on('connection', (socket) => {
		console.log(`User connected: ${socket.id}`);

		// Send welcome message to the connected user
		socket.emit('welcome', {
			message: 'Welcome to the socket server',
			socketId: socket.id,
		});

		// Notify all other users
		socket.broadcast.emit('user:connected', {
			message: 'A new user joined',
			socketId: socket.id,
		});

		socket.on('notification:sent', (data) => {
			console.log(`NEW NOTIFICATION EMITTED FROM THE FRONTEND: ${data}`);
			io.emit('notification:received', data);
		});

		socket.on('disconnect', () => {
			console.log(`User disconnected: ${socket.id}`);

			// Notify others on disconnect
			socket.broadcast.emit('user:disconnected', {
				socketId: socket.id,
			});
		});
	});

	return io;
}
