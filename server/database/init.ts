// Standalone script: creates the database schema. Run with `npm run db:init`.
import pg, { Client } from "pg";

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

	//	await client.query(`DROP TABLE users`);

	await createUsersTable(client);
	await createUserProfilesTable(client);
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

async function createUsersTable(client: Client): Promise<void>
{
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
}

async function createUserProfilesTable(client: Client): Promise<void>
{
	await client.query(`
        CREATE TABLE IF NOT EXISTS user_profiles
        (
            user_id    BIGINT PRIMARY KEY REFERENCES users (id) ON DELETE CASCADE,
            first_name VARCHAR(50) NOT NULL,
            last_name  VARCHAR(50) NOT NULL,
            bio        TEXT,
            country    VARCHAR(100),
            city       VARCHAR(100),
            occupation VARCHAR(100)
        )
	`);
}



