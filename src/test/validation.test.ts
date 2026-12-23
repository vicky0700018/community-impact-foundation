import { describe, expect, it } from "vitest";

import { checkDemoCredentials, validateEnquiry } from "@/lib/validation";

describe("demo admin login", () => {
  it("accepts the demo credentials from the brief", () => {
    expect(checkDemoCredentials("admin@globalsocialfoundation.com", "GlobalSocial@$4994")).toBe(true);
  });
  it("rejects a wrong password", () => {
    expect(checkDemoCredentials("admin@globalsocialfoundation.com", "GlobalSocial")).toBe(false);
  });
});

describe("contact form validation", () => {
  const valid = {
    name: "Test Person",
    email: "person@example.com",
    phone: "9000000000",
    subject: "Volunteering",
    message: "I would like to know more about the foundation.",
  };
  it("passes a complete enquiry", () => {
    expect(validateEnquiry(valid)).toEqual({});
  });
  it("flags every missing field", () => {
    const errors = validateEnquiry({ name: "", email: "", phone: "", subject: "", message: "" });
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name", "phone", "subject"]);
  });
  it("rejects a malformed email", () => {
    expect(validateEnquiry({ ...valid, email: "person@" }).email).toBeDefined();
  });
});
