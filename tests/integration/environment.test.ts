import { describe, expect, it } from "vitest";

describe("Ambiente de desenvolvimento", () => {
  it("deve executar operações básicas corretamente", () => {
    expect(2 + 2).toBe(4);
  });

  it("deve reconhecer a versão principal do Node.js", () => {
    const majorVersion = Number(process.versions.node.split(".")[0]);

    expect(majorVersion).toBe(22);
  });

  it("deve executar operações assíncronas", async () => {
    const result = await Promise.resolve("Fulfillment Intelligence Hub");

    expect(result).toBe("Fulfillment Intelligence Hub");
  });
});
