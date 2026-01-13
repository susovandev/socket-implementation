import authRoutes from './modules/auth/auth.routes.js';

/**
 * Configures routes for the application.
 * @param {Express.Application} app - The Express application object.
 * @example
 * configureRoutes(app);
 */
export default function configureRoutes(app) {
	app.use('/api/v1/auth', authRoutes);
}
