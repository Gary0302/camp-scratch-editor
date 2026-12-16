import { describe, expect, it } from "vitest";
import { DEFAULT_LOCALE, readLocale, saveLocale } from "../src/editor/locale-preference";

function memoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => void map.set(k, v),
  };
}

const blockedStorage = {
  getItem: (): string | null => {
    throw new Error("SecurityError");
  },
  setItem: () => {
    throw new Error("SecurityError");
  },
};

describe("locale preference", () => {
  it("defaults to Traditional Chinese when nothing was saved", () => {
    expect(readLocale(memoryStorage())).toBe(DEFAULT_LOCALE);
    expect(DEFAULT_LOCALE).toBe("zh-tw");
  });

  it("reads back the saved locale", () => {
    const storage = memoryStorage();
    saveLocale("en", storage);
    expect(readLocale(storage)).toBe("en");
  });

  it("falls back to the default when storage is blocked", () => {
    expect(() => saveLocale("en", blockedStorage)).not.toThrow();
    expect(readLocale(blockedStorage)).toBe(DEFAULT_LOCALE);
  });
});
