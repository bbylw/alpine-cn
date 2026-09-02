export type Theme = "light" | "dark";

const STORAGE_KEY = "alpine-cn-theme";

/** 解析初始主题：本地记录优先，其次跟随系统偏好；手册默认落在亮色纸面。 */
export function resolveInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    /* 隐私模式或禁用存储时静默回落 */
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function applyTheme(theme: Theme) {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", theme);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#0b0f0d" : "#edf0ee");
}

export function persistTheme(theme: Theme) {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* 忽略写入失败 */
  }
}

/** 供 index.html 头部内联调用，首帧前定色，杜绝刷新闪白/闪黑。 */
export function bootTheme() {
  const theme = resolveInitialTheme();
  applyTheme(theme);
  return theme;
}
