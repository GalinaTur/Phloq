import { profileSetupSchema } from "#server/utils/validation.ts";
import { z } from "zod";

export default defineEventHandler(async (event) =>
{
	const body = await readBody(event);
	const result = profileSetupSchema.safeParse(body);

	if (!result.success)
	{
		throw createError({
			status: 400,
			statusText: "Bad Request",
			message: result.error.issues.map(issue => issue.message).join("; "),
			data: {fieldErrors: z.flattenError(result.error).fieldErrors},
		});
	}

	const {firstName, lastName, bio, country, city, occupation} = result.data;
	const {user} = await requireUserSession(event);

	await getDb().query(
		"INSERT INTO user_profiles (user_id, first_name, last_name, bio, country, city, occupation) VALUES ($1, $2, $3, $4, $5, $6, $7)",
		[user.id, firstName, lastName, bio, country, city, occupation],
	);

	await setUserSession(event, {
		user: {
			...user,
			hasCompletedSetup: true
		}
	});
});