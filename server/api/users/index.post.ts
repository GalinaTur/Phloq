import type { PublicUser } from "#shared/types/auth.types.ts";
import argon2 from "argon2";
import { nanoid } from "nanoid";
import { z } from "zod";

const enum uniqueFields
{
	username = "username",
	email = "email",
}

export default defineEventHandler(async (event) =>
{
	const body = await readBody(event);
	const result = registerSchema.safeParse(body);

	if (!result.success)
	{
		throw createError({
			status: 400,
			statusText: "Bad Request",
			message: result.error.issues.map(issue => issue.message).join("; "),
			data: {fieldErrors: z.flattenError(result.error).fieldErrors},
		});
	}

	const {username, email, password} = result.data;

	const conflicts = await findUserConflicts(username, email);

	if (conflicts.length > 0)
	{
		const emailTaken = conflicts.includes(uniqueFields.email);

		throw createError({
			status: 409,
			statusText: "Conflict",
			message: emailTaken ? "Email is already registered" : "Username is already taken",
			data: {conflicts},
		});
	}

	const user = await registerUser(username, email, password);

	await setUserSession(event, {
		user: {
			id: user.id,
			publicId: user.public_id,
			username: user.username,
			email,
			hasCompletedSetup: false
		}
	});

	return {success: true};
});

async function registerUser(username: string, email: string, password: string): Promise<PublicUser>
{
	try
	{
		const hashedPassword = await argon2.hash(password, {
			type: argon2.argon2id,
		});

		const publicId = nanoid(12);

		const result = await getDb().query<{ id: number }>(
			"INSERT INTO users (username, public_id, email,password_hash) VALUES ($1, $2, $3, $4) RETURNING id, public_id, username",
			[username, publicId, email, hashedPassword],
		);

		const user = result.rows[0] as PublicUser;

		if (!user)
		{
			throw createError({
				status: 500,
				statusText: "Internal Server Error",
				message: "Could not create the account. Please try again later.",
			});
		}

		return user;
	}
	catch (error)
	{
		const pgError = error as { code?: string; constraint?: string };
		if (pgError.code === "23505") // 23505 = unique_violation (race: inserted between pre-check and INSERT)
		{
			const field = pgError.constraint === "users_email_key" ? uniqueFields.email : uniqueFields.username;
			throw createError({
				status: 409,
				statusText: "Conflict",
				message: field === uniqueFields.email ? "Email is already registered" : "Username is already taken",
				data: {conflicts: [field]},
			});
		}

		throw createError({
			status: 500,
			statusText: "Internal Server Error",
			message: "Could not create the account. Please try again later.",
		});
	}
}

async function findUserConflicts(username: string, email: string): Promise<(uniqueFields)[]>
{
	const {rows} = await getDb().query<{ username: string; email: string }>(
		"SELECT username, email FROM users WHERE lower(username) = lower($1) OR lower(email) = lower($2)",
		[username, email],
	);

	const conflictedFields: (uniqueFields)[] = [];

	if (rows.some(r => r.username.toLowerCase() === username.toLowerCase()))
	{
		conflictedFields.push(uniqueFields.username);
	}
	if (rows.some(r => r.email.toLowerCase() === email.toLowerCase()))
	{
		conflictedFields.push(uniqueFields.email);
	}
	return conflictedFields;
}