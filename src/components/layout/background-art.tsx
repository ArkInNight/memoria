function BackgroundArt({ darkMode }: { darkMode: boolean }) {
  // Only the active theme's image is rendered, so the browser fetches one
  // artwork at a time; the other loads from cache on first theme toggle,
  // with the crossfade easing the swap.
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      <div
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ease-in-out ${
          darkMode ? "opacity-0" : "opacity-100"
        }`}
        style={
          darkMode ? undefined : { backgroundImage: "url(/images/Inside_Suitcase_Day_BG.webp)" }
        }
      />

      <div
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ease-in-out ${
          darkMode ? "opacity-100" : "opacity-0"
        }`}
        style={
          darkMode ? { backgroundImage: "url(/images/Inside_Suitcase_Night_BG.webp)" } : undefined
        }
      />
    </div>
  );
}

export { BackgroundArt };
