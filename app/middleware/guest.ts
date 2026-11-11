export default defineNuxtRouteMiddleware((to, from) =>
{
	const {user, loggedIn} = useUserSession();

	if (!loggedIn.value)
	{
		return;
	}

	if (user.value?.hasCompletedSetup !== true)
	{
		return navigateTo("/profile-setup");
	}

	return navigateTo(user.value.publicId ? `/users/${user.value.publicId}` : "/");
});