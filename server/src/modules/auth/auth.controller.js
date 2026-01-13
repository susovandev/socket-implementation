import {
	comparePasswordHelper,
	hashPasswordHelper,
} from '../../helper/password.js';
import userModel from '../../models/user.model.js';
import {
	ACCESS_TOKEN_TTL,
	REFRESH_TOKEN_TTL,
	signAccessAndRefreshTokensHelper,
} from '../../helper/token.js';
class AuthController {
	/**
	 * Checks if a user already exists with the given username or email.
	 * @param {Object} params - An object containing the username and email.
	 * @returns {Promise<UserDocument>} - A promise that resolves to the user document if found.
	 */
	async userExitsWithEmailOrUsername({ username, email }) {
		return await userModel.findOne({
			$or: [{ username }, { email }],
		});
	}
	/**
	 * Creates a new user account.
	 * @param {Object} params - An object containing the username, email, and hashed password.
	 * @returns {Promise<UserDocument>} - A promise that resolves to the newly created user document.
	 */
	async createNewUserAccount(params) {
		const { username, email, hashedPassword } = params;
		const newUser = await userModel.create({
			username,
			email,
			password: hashedPassword,
		});
		return newUser;
	}

	/**
	 * Unsets the refresh token for a user with the given sub.
	 * @param {string} sub - The user's sub (id).
	 * @returns {Promise<UserDocument>} - A promise that resolves to the updated user document.
	 */
	async unsetRefreshToken(sub) {
		return await userModel.findOneAndUpdate(
			{ _id: sub },
			{ refreshToken: { $unset: 1 } },
			{ new: true },
		);
	}

	/**
	 * Registers a new user account.
	 * @param {Request} req - The Express request object.
	 * @param {Response} res - The Express response object.
	 * @returns {Promise<Response>} - A promise that resolves to the response object.
	 * @throws {Error} - If registration fails.
	 */
	async registerHandler(req, res) {
		try {
			const { username, email, password } = req.body;

			// Check if account already exists
			const isAccountAlreadyExists = await this.userExitsWithEmailOrUsername({
				username,
				email,
			});
			if (isAccountAlreadyExists) {
				return res.status(400).json({
					status: false,
					statusCode: 400,
					message: 'Invalid credentials',
				});
			}

			// Hash user password
			const hashedPassword = await hashPasswordHelper(password);

			// Create new User
			const newUser = await this.createNewUserAccount({
				username,
				email,
				hashedPassword,
			});
			if (!newUser) {
				return res.status(500).json({
					status: false,
					statusCode: 500,
					message: 'Registration failed',
				});
			}

			return res.status(201).json({
				status: true,
				statusCode: 201,
				message: 'Registration successful',
			});
		} catch (error) {
			console.error(`REGISTRATION ERROR: ${error?.message ?? error}`);
			return res.status(500).json({
				status: false,
				statusCode: 500,
				message: 'Registration failed',
				...(process.env.NODE_ENV === 'development' && {
					error: error?.message ?? error,
				}),
			});
		}
	}

	/**
	 * Login handler
	 * @param {Request} req - Request object
	 * @param {Response} res - Response object
	 * @returns {Promise<void>} - A promise that resolves to void
	 *
	 * This function handles the login process. It checks if an account exists with the given email,
	 * compares the given password with the stored password, and generates access and refresh tokens
	 * if the credentials are valid.
	 */
	async loginHandler(req, res) {
		try {
			const { email, password } = req.body;

			// check if account exists
			const user = await this.userExitsWithEmailOrUsername({ email });
			if (!user) {
				return res.status(400).json({
					status: false,
					statusCode: 400,
					message: 'Invalid credentials',
				});
			}

			// Compare user Password
			const isPasswordMatch = await comparePasswordHelper(
				password,
				user?.password,
			);
			if (!isPasswordMatch) {
				return res.status(400).json({
					status: false,
					statusCode: 400,
					message: 'Invalid credentials',
				});
			}

			if (!user?.isActive || user?.isDeleted) {
				return res.status(409).json({
					status: false,
					statusCode: 409,
					message: 'Your account is disabled',
				});
			}

			// Generate tokens
			const { accessToken, refreshToken } =
				signAccessAndRefreshTokensHelper(user);

			return res
				.cookie('accessToken', accessToken, {
					httpOnly: true,
					secure: process.env.NODE_ENV === 'production',
					sameSite: 'lax',
					maxAge: ACCESS_TOKEN_TTL,
				})
				.cookie('refreshToken', refreshToken, {
					httpOnly: true,
					secure: process.env.NODE_ENV === 'production',
					sameSite: 'lax',
					maxAge: REFRESH_TOKEN_TTL,
				})
				.status(200)
				.json({
					status: true,
					statusCode: 200,
					message: 'Login successful',
				});
		} catch (error) {
			console.error(`LOGIN ERROR: ${error?.message ?? error}`);
			return res.status(500).json({
				status: false,
				statusCode: 500,
				message: 'Login failed',
				...(process.env.NODE_ENV === 'development' && {
					error: error?.message ?? error,
				}),
			});
		}
	}

	/**
	 * Logout user and clear access and refresh tokens.
	 * @param {Request} req - The Express request object.
	 * @param {Response} res - The Express response object.
	 * @returns {Promise<Response>} - A promise that resolves to the response object.
	 * @throws {Error} - If logout fails.
	 */
	async logoutHandler(req, res) {
		try {
			const { sub } = req?.user;

			const user = await this.unsetRefreshToken(sub);
			if (!user) {
				return res.status(404).json({
					status: false,
					statusCode: 404,
					message: 'Your account id is invalid',
				});
			}

			return res
				.clearCookie('accessToken')
				.clearCookie('refreshToken')
				.status(200)
				.json({
					status: true,
					statusCode: 200,
					message: 'Logout successful',
				});
		} catch (error) {
			console.error(`LOGOUT ERROR: ${error?.message ?? error}`);
			return res.status(500).json({
				status: false,
				statusCode: 500,
				message: 'LOGOUT failed',
				...(process.env.NODE_ENV === 'development' && {
					error: error?.message ?? error,
				}),
			});
		}
	}
}

export default new AuthController();
