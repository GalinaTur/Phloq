export default defineNuxtRouteMiddleware((to, from) =>
{
	const {loggedIn, user} = useUserSession();
	const publicPages = ["/", "/login", "/register", "/verify-2fa"];
	const isPublicPage = publicPages.includes(to.path);

	if (!loggedIn.value && !isPublicPage)
	{
		return navigateTo(`/login?redirect=${encodeURIComponent(to.fullPath)}`);
	}

	if (loggedIn.value && !user.value?.hasCompletedSetup && to.path !== "/profile-setup")
	{
		return navigateTo("/profile-setup", {replace: true});
	}

	if (loggedIn.value && user.value?.hasCompletedSetup && to.path === "/profile-setup")
	{
		return navigateTo(`/users/${user.value.publicId}`, {replace: true});
	}

	if (loggedIn.value && user.value?.hasCompletedSetup && ["/login", "/register"].includes(to.path))
	{
		return navigateTo(`/users/${user.value.publicId}`, {replace: true});
	}
});