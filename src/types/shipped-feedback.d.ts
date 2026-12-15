interface Window {
  ShippedFeedback?: {
    open(): void;
    close(): void;
    toggle(): void;
    setTheme(theme: "light" | "dark" | "auto"): void;
    identify(user: { name?: string; email?: string } | null): void;
  };
}
