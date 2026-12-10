import type { ProfileData } from "#shared/types/profile.types.ts";

export default defineEventHandler(async (event) => {
	const publicId = getRouterParam(event, 'user_id')

	const { rows } = await getDb().query<ProfileData>(
		`SELECT u.username,
                EXTRACT(YEAR FROM u.created_at) AS "joinYear",
                p.first_name AS "firstName",
                p.last_name  AS "lastName",
                p.bio,
                p.country,
                p.city,
                p.occupation
         FROM users u
                  LEFT JOIN user_profiles p ON p.user_id = u.id
         WHERE u.public_id = $1`,
		[publicId],
	)

	const profile = rows[0]
	if (!profile) {
		throw createError({ statusCode: 404, statusMessage: 'User not found' })
	}

	return profile
})
