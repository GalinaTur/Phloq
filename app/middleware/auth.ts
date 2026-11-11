export default defineNuxtRouteMiddleware((to, from) =>
{
	const {user, loggedIn} = useUserSession();

	if (!loggedIn.value)
	{
		return navigateTo(`/login?redirect=${encodeURIComponent(to.fullPath)}`);
	}

	if (user.value?.hasCompletedSetup !== true && to.path !== "/profile-setup")
	{
		return navigateTo(`/profile-setup?redirect=${encodeURIComponent(to.fullPath)}`);
	}
});