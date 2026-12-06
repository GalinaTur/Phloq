import { z } from "zod";

const emailSchema = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address").max(255, "Email is too long"),);
const passwordSchema = z.string().min(8, "Password must be at least 8 characters").max(128, "Password is too long");

export const registerSchema = z.object({
	username: z.string().trim().toLowerCase().min(3, "Username must be at least 3 characters").max(50, "Username must be at most 50 characters"),
	email: emailSchema,
	password: passwordSchema,
});

export const loginSchema = z.object({
	email: emailSchema,
	password: passwordSchema,
});

export const profileSetupSchema = z.object({
	firstName: z.string().trim().min(1).max(50),
	lastName: z.string().trim().min(1).max(50),
	bio: z.string().trim().max(500).optional(),
	country: z.string().trim().max(100).optional(),
	city: z.string().trim().max(100).optional(),
	occupation: z.string().trim().max(100).optional(),
});