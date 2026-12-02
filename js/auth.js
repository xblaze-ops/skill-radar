
document.addEventListener("DOMContentLoaded", () => {
  const message = document.getElementById("authMessage");
  const googleButton = document.getElementById("googleButton");

  if (!message || !googleButton) {
    console.error("Google login elements are missing from auth.html");
    return;
  }

  if (!window.google || !window.google.accounts) {
    message.textContent = "Google Sign-In could not load. Check your internet connection and reload.";
    return;
  }

  if (
    !GOOGLE_CLIENT_ID ||
    GOOGLE_CLIENT_ID.startsWith("YOUR_")
  ) {
    message.textContent = "Please configure your Google Client ID in js/config.js.";
    return;
  }

  google.accounts.id.initialize({
    client_id: GOOGLE_CLIENT_ID,

    callback: async (response) => {
      message.textContent = "Verifying your Google account...";
      googleButton.style.pointerEvents = "none";

      try {
        const result = await api.request("/auth/google", {
          method: "POST",
          body: JSON.stringify({
            credential: response.credential
          })
        });

        api.saveSession(result);

        message.textContent = "Login successful! Redirecting...";

        window.location.href = "careers.html";

      } catch (error) {
        message.textContent = error.message;
        googleButton.style.pointerEvents = "auto";
      }
    }
  });

  google.accounts.id.renderButton(googleButton, {
    theme: "outline",
    size: "large",
    shape: "pill",
    text: "continue_with",
    width: 300
  });
});
