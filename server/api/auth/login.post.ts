import argon2 from "argon2";
import { z } from "zod";

export default defineEventHandler(async (event) =>
{
	const body = await readBody(event);
	const result = loginSchema.safeParse(body);

	if (!result.success)
	{
		throw createError({
			status: 400,
			statusText: "Bad Request",
			message: result.error.issues.map(issue => issue.message).join("; "),
			data: {fieldErrors: z.flattenError(result.error).fieldErrors},
		});
	}
	const {email, password} = result.data;

	const {rows} = await getDb().query(
		"SELECT id, public_id, username, email, password_hash FROM users WHERE lower(email) = lower($1)",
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

	const {rows: setupRows} = await getDb().query(
		"SELECT 1 FROM user_profiles WHERE user_id = $1 LIMIT 1",
		[user.id],
	);
	const setupProfile = setupRows[0];

	await setUserSession(event, {
		user: {
			id: user.id,
			publicId: user.public_id,
			username: user.username,
			email: user.email,
			hasCompletedSetup: !!setupProfile
		}
	});

	return {success: true};
});