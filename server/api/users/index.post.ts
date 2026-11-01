import argon2 from "argon2";

export default defineEventHandler(async (event) =>
{
	const body = await readBody(event);
	const {username, email, password} = body;
	if (!username || !email || !password || password.length < 8)
	{
		throw createError({
			status: 400,
			statusText: "Bad Request",
			message: "Invalid user data",
		});
	}
	const hashedPassword = await argon2.hash(password, {
		type: argon2.argon2id,
	});

	try
	{
		const result = await getDb().query(
			"INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username",
			[username, email, hashedPassword],
		);
		setResponseStatus(event, 201);
		return result.rows[0];
	}
	catch (error)
	{
		if ((error as { code?: string }).code === "23505") // 23505 = unique_violation: username or email already exists
		{
			throw createError({
				status: 409,
				statusText: "Conflict",
				message: "User with this username or email already exists",
			});
		}
		throw error;
	}
});
