import 'dotenv/config';
import initApplication from './src/app.js';

export default function bootstrapServer() {
  const server = initApplication();
	const port = process.env.PORT || 3000;
	server.listen(port, () => {
		console.log(`Server is running on http://localhost:${port}`);
	});
}

bootstrapServer();
