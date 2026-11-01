import argon2 from "argon2";

export default defineEventHandler(async (event) =>
{
	const body = await readBody(event);
	const {email, password} = body;

	const {rows} = await getDb().query(
		"SELECT id, public_id, username, password_hash FROM users WHERE lower(email) = lower($1)",
		[email],
	);
	const user = rows[0];

	if (!user || !(await argon2.verify(user.password_hash, password)))
	{
		throw createError({
			status: 401,
			statusText: "Unauthorized",
			message: "Invalid email or password",
		});
	}

	await setUserSession(event, {
		user: {
			id: user.id,
			publicId: user.public_id,
			username: user.username
		}
	});

	return {success: true};
});