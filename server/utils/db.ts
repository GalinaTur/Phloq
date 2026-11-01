import { Pool } from "pg";

let pool: Pool;

export function getDb(): Pool
{
	if (!pool)
	{
		const config = useRuntimeConfig();

		if (!config.databaseUrl)
		{
			throw new Error("Database URL is missing");
		}

		pool = new Pool({
			connectionString: config.databaseUrl,
			max: 10
		});
	}

	return pool;
}