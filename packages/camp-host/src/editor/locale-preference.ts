/**
 * 學生在「設定 > 語言」選的語言，存在本網域的 localStorage，下次開編輯器沿用。
 * 上游 standalone 版不保存語言（官網是 scratch-www 用 cookie 存的），所以由外殼保存。
 * 儲存被擋（隱私模式、瀏覽器封鎖 iframe 的儲存）時就只用預設的繁體中文，不影響編輯。
 */

export const DEFAULT_LOCALE = "zh-tw";
const KEY = "camp-editor-locale";

type LocaleStorage = Pick<Storage, "getItem" | "setItem">;

export function readLocale(storage: LocaleStorage = localStorage): string {
  try {
    return storage.getItem(KEY) || DEFAULT_LOCALE;
  } catch {
    return DEFAULT_LOCALE;
  }
}

export function saveLocale(locale: string, storage: LocaleStorage = localStorage): void {
  try {
    storage.setItem(KEY, locale);
  } catch {
    // 存不了就下次回到預設語言。
  }
}
