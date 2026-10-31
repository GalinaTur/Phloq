import { mountSuspended } from "@nuxt/test-utils/runtime";
import { describe, expect, it } from "vitest";
import PasswordField from "~/components/auth/PasswordField.vue";

describe("PasswordField", () =>
{
	it("toggles password visibility", async () =>
	{
		const wrapper = await mountSuspended(PasswordField, {
			props: {placeholder: "Enter your password", autocomplete: "current-password"},
		});
		const input = wrapper.get("input");
		const button = wrapper.get("button");

		expect(input.attributes("type")).toBe("password");
		expect(button.text()).toBe("Show");

		await button.trigger("click");

		expect(input.attributes("type")).toBe("text");
		expect(button.attributes("aria-label")).toBe("Hide password");
	});
});

