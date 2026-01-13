import jwt from 'jsonwebtoken';

export const ACCESS_TOKEN_TTL = 15 * 60 * 1000;
export const REFRESH_TOKEN_TTL = 7 * 24 * 60 * 60 * 1000;

/**
 * Signs an access token for the given user.
 * @param {User} user - The user object.
 * @returns {string} - The signed access token.
 * @throws {Error} - If token signing fails.
 */
export function signAccessTokenHelper(user) {
	return jwt.sign(
		{
			sub: user?._id,
			username: user?.username,
			role: user?.role,
		},
		process.env.ACCESS_TOKEN_SECRET,
		ACCESS_TOKEN_TTL,
	);
}

/**
 * Signs an access token for the given user.
 * @param {User} user - The user object.
 * @returns {string} - The signed access token.
 * @throws {Error} - If token signing fails.
 */
export function signRefreshTokenHelper(user) {
	return jwt.sign(
		{
			sub: user?._id,
			username: user?.username,
			role: user?.role,
		},
		process.env.REFRESH_TOKEN_SECRET,
		REFRESH_TOKEN_TTL,
	);
}

/**
 * Verifies the given access token.
 * @param {string} token - The access token to verify.
 * @returns {Object} - The verified access token.
 * @throws {Error} - If token verification fails.
 * @example
 * const accessToken = verifyAccessTokenHelper('access-token');
 * console.log(accessToken); // { sub: 'user-id', username: 'username', role: 'role' }
 */
export function verifyAccessTokenHelper(token) {
	try {
		const accessToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
		return accessToken;
	} catch (error) {
		console.error('Error verifying access token:', error);
		return null;
	}
}

/**
 * Verifies the given refresh token.
 * @param {string} token - The refresh token.
 * @returns {Object} - The verified refresh token.
 * @throws {Error} - If token verification fails.
 */
export function verifyRefreshTokenHelper(token) {
	try {
		const refreshToken = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
		return refreshToken;
	} catch (error) {
		console.error('Error verifying refresh token:', error);
		return null;
	}
}

/**
 * Signs access and refresh tokens for the given user.
 * @param {User} user - The user object.
 * @returns {Object} - An object containing the access and refresh tokens.
 * @throws {Error} - If token signing fails.
 */
export function signAccessAndRefreshTokensHelper(user) {
	const accessToken = signAccessTokenHelper(user);
	const refreshToken = signAccessTokenHelper(user);
	if (!accessToken || !refreshToken) {
		throw new Error('Error signing tokens');
	}
	return { accessToken, refreshToken };
}
