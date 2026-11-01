import { z } from "zod";

export const registerSchema = z.object({
	username: z.string().trim().toLowerCase().min(3, "Username must be at least 3 characters").max(50, "Username must be at most 50 characters"),
	email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address").max(255, "Email is too long")),
	password: z.string().min(8, "Password must be at least 8 characters").max(128, "Password is too long"),
});