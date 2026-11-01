export default defineEventHandler(async () =>
{
	const result = await getDb().query("SELECT NOW() AS time");

	return {
		database: "connected",
		time: result.rows[0].time
	};
});