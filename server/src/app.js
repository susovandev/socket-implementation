import { createServer } from 'node:http';
import express from 'express';
import cors from 'cors';
import initSocket from '../config/socket.js';
import configureRoutes from './routes.js';

export default function initApplication() {
	// Initialize express app
	const app = express();

	// Initialize middlewares
	app.use(express.json());
	app.use(express.urlencoded({ extended: true }));

	// cors middleware
	app.use(cors({ origin: '*' }));

	// Initialize http server from express
	const server = createServer(app);

	// Initialize socket server
	const io = initSocket(server);

	// Routes
	configureRoutes(app);

	return server;
}
