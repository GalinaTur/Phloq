declare module "#auth-utils"
{
	interface User
	{
		id: number;
		publicId: string;
		username: string;
		email: string;
		hasCompletedSetup?: boolean;
	}
}

export {};