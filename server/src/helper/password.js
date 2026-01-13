import bcrypt from 'bcryptjs';

/**
 * Hashes a given password using bcrypt.
 * @param {string} password - The password to be hashed.
 * @returns {Promise<string>} - A promise that resolves to the hashed password.
 * @throws {Error} - If the password can't be hashed.
 */
export async function hashPasswordHelper(password) {
	try {
		const genSalt = await bcrypt.genSalt(10);
		const hashedPassword = await bcrypt.hash(password, genSalt);

		return hashedPassword;
	} catch (error) {
		console.error('Error hashing password:', error);
		throw new Error("Password can't be hashed");
	}
}

/**
 * Compares a given password with its hashed version using bcrypt.
 * @param {string} password - The password to be compared.
 * @param {string} hashedPassword - The hashed password to compare with.
 * @returns {Promise<boolean>} - A promise that resolves to true if the password matches the hashed password, false otherwise.
 **/
export async function comparePasswordHelper(password, hashedPassword) {
	try {
		return await bcrypt.compare(password, hashedPassword);
	} catch (error) {
		console.error('Error hashing password:', error);
		throw new Error("Password can't be hashed");
	}
}
