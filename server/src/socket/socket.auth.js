import jwt from 'jsonwebtoken';

export function socketAuth(socket, next) {
	try {
		const token = socket.handshake.auth?.token;
		if (!token) return next(new Error('Unauthorized'));

		const payload = jwt.verify(token, process.env.JWT_SECRET);
		socket.data.user = payload;

		next();
	} catch {
		next(new Error('Unauthorized'));
	}
}
