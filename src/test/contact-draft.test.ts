import { describe, expect, it } from "vitest";
import { contactEmailDraft } from "@/components/contacto/contact-data";

describe("Contact email draft", () => {
  it("includes entered information and resolves the selected service", () => {
    const draft = contactEmailDraft({ name: "Ana Pérez", phone: "+57 300 123 4567", email: "ana@example.com", service: "revistas", message: "Consulta sobre mi revista & edición" });
    expect(draft.startsWith("mailto:editorial@cuc.edu.co?")).toBe(true);
    const params = new URLSearchParams(draft.split("?")[1]);
    expect(params.get("subject")).toBe("Consulta editorial: Gestión de revistas científicas");
    expect(params.get("body")).toContain("Nombre: Ana Pérez\nTeléfono: +57 300 123 4567\nCorreo: ana@example.com");
    expect(params.get("body")).toContain("Consulta sobre mi revista & edición");
  });
});