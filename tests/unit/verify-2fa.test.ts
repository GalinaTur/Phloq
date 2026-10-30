import { mountSuspended } from "@nuxt/test-utils/runtime";
import { describe, expect, it } from "vitest";
import Verify2FAPage from "~/pages/verify-2fa.vue";

describe("verify-2fa page", () =>
{
	it("keeps only digits and enables submit at 6 digits", async () =>
	{
		const wrapper = await mountSuspended(Verify2FAPage);
		const input = wrapper.get("#code");
		const submit = wrapper.get("button[type=\"submit\"]");

		expect(submit.attributes("disabled")).toBeDefined();

		await input.setValue("12a3-4567");

		expect((input.element as HTMLInputElement).value).toBe("123456");
		expect(submit.attributes("disabled")).toBeUndefined();
	});
});

