import { FetchError } from "ofetch";

interface IRequestResponse
{
	data: unknown,
	error: string | null
}

export async function useApiRequest<T>(url: string, options?: Parameters<typeof $fetch>[1]): Promise<IRequestResponse>
{
	try
	{
		const data = await $fetch<T>(url, options);
		return {data, error: null};
	}
	catch (error)
	{
		const fetchError = error as FetchError;
		let message = fetchError.data?.message ?? "Something went wrong. Please try again.";

		return {data: null, error: message};
	}
}