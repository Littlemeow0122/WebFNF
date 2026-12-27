(() => {
  const progressCharacters = "0123456789%";

  const startGame = (otherFontFaces) => {
    const hasTouchInput =
      navigator.maxTouchPoints > 0 ||
      (window.matchMedia?.("(any-pointer: coarse)").matches ?? false);
    const screenShortSide = Math.min(
      window.screen?.width ?? Number.POSITIVE_INFINITY,
      window.screen?.height ?? Number.POSITIVE_INFINITY,
    );
    const isMobileDevice =
      navigator.userAgentData?.mobile === true ||
      /Android|iPhone|iPad|iPod|Mobile|Windows Phone|IEMobile/i.test(
        navigator.userAgent,
      ) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) ||
      screenShortSide <= 600;
    window.WEBFNF_HAS_TOUCH = hasTouchInput;
    window.WEBFNF_IS_MOBILE =
      isMobileDevice && (hasTouchInput || screenShortSide <= 600);
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch((error) => {
        console.error("Unable to register the static-asset cache", error);
      });
    }
    document.documentElement.classList.remove("fonts-pending");
    lime.embed("Funkin", "openfl-content", 1280, 720, { parameters: {} });

    Promise.all(otherFontFaces.map((font) => font.load())).catch((error) => {
      console.error("Unable to load one or more game fonts", error);
    });
  };

  const showFontError = (error) => {
    console.error("Unable to load game fonts", error);

    const message = document.createElement("div");
    message.setAttribute("role", "alert");
    message.textContent =
      "Unable to load the game fonts. Check the browser console and reload.";
    message.style.cssText =
      "position:fixed;inset:24px;color:#fff;font:16px sans-serif;";
    document.documentElement.style.background = "#000";
    document.body.style.background = "#000";
    document.body.appendChild(message);
  };

  if (!document.fonts) {
    showFontError(new Error("This browser does not support the Font Loading API."));
    return;
  }

  Promise.resolve()
    .then(async () => {
      const fontFaces = Array.from(document.fonts);
      if (fontFaces.length === 0) {
        throw new Error("No CSS font faces were found.");
      }

      const loadingFont = fontFaces.find((font) => font.family === "DS-Digital");
      if (!loadingFont) {
        throw new Error("The DS-Digital font face was not found.");
      }

      const loadedFonts = await document.fonts.load(
        "16px 'DS-Digital'",
        progressCharacters,
      );

      if (
        loadingFont.status !== "loaded" ||
        !loadedFonts.some(
          (font) => font.family === "DS-Digital" && font.status === "loaded",
        ) ||
        !document.fonts.check("16px 'DS-Digital'", progressCharacters)
      ) {
        throw new Error("The DS-Digital font face was not loaded.");
      }

      startGame(fontFaces.filter((font) => font !== loadingFont));
    })
    .catch(showFontError);
})();
