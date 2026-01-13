import { verifyAccessTokenHelper } from '../helper/token.js';

export async function AuthGuard(req, res, next) {
	const accessToken = await req?.cookies?.accessToken;
	if (!accessToken) {
		return res
			.status(401)
			.json({ status: false, statusCode: 401, message: 'Unauthorized' });
	}

	try {
		const decodedToken = verifyAccessTokenHelper(accessToken);
		if (!decodedToken) {
			return res
				.status(401)
				.json({ status: false, statusCode: 401, message: 'Unauthorized' });
		}
		req.user = decodedToken;
		next();
	} catch (error) {
		console.error('Error verifying access token:', error);
		return res.status(401).json({
			status: false,
			statusCode: 401,
			message: 'Unauthorized',
		});
	}
}
