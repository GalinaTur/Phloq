// Standalone script: creates the database schema. Run with `npm run db:init`.
import pg from "pg";

const connectionString = process.env.NUXT_DATABASE_URL;

if (!connectionString)
{
	console.error("NUXT_DATABASE_URL is not set (check .env)");
	process.exit(1);
}

const client = new pg.Client({connectionString});

try
{
	await client.connect();

	await client.query(`DROP TABLE users`);

	await client.query(`
        CREATE TABLE IF NOT EXISTS users
        (
            id            SERIAL PRIMARY KEY,
            username      VARCHAR(50)  NOT NULL UNIQUE,
            public_id     CHAR(12)     NOT NULL UNIQUE,
            email         VARCHAR(255) NOT NULL UNIQUE,
            password_hash VARCHAR(255) NOT NULL,
            created_at    TIMESTAMPTZ DEFAULT NOW()
        )
	`);

	console.log("Database initialized successfully");
}
catch (error)
{
	console.error("Database initialization failed:", error);
	process.exitCode = 1;
}
finally
{
	await client.end();
}

