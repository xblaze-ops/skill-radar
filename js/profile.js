
const PROFILE_API = "http://localhost:5000/api/profile";

const form = document.getElementById("profileForm");
const message = document.getElementById("profileMessage");
const saveButton = document.getElementById("saveButton");
const cancelButton = document.getElementById("cancelButton");

const fields = [
  "full_name",
  "phone",
  "location",
  "college",
  "course",
  "study_year",
  "linkedin",
  "github",
  "bio"
];

let originalProfile = {};

function getToken() {
  // Check common token storage keys.
  const keys = [
    "token",
    "skillradar_token",
    "authToken",
    "jwt"
  ];

  for (const key of keys) {
    const value = localStorage.getItem(key);

    if (value && !value.startsWith("{")) {
      return value;
    }
  }

  // Check stored session objects.
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);

    try {
      const value = JSON.parse(localStorage.getItem(key));

      if (value && typeof value === "object") {
        if (value.token) return value.token;
        if (value.accessToken) return value.accessToken;
      }
    } catch (error) {}
  }

  return null;
}

function showMessage(text, success = false) {
  message.textContent = text;
  message.style.color = success ? "green" : "crimson";
}

function fillProfile(profile) {
  fields.forEach(field => {
    document.getElementById(field).value =
      profile[field] || "";
  });

  document.getElementById("email").value =
    profile.email || "";

  document.getElementById("profileDisplayName").textContent =
    profile.full_name || "Student";

  document.getElementById("profileDisplayEmail").textContent =
    profile.email || "";

  document.getElementById("profilePicture").src =
    profile.picture || "https://placehold.co/100x100?text=User";

  originalProfile = { ...profile };
}

async function loadProfile() {
  const token = getToken();

  if (!token) {
    showMessage("Please sign in to view your profile.");
    saveButton.disabled = true;
    return;
  }

  try {
    const response = await fetch(PROFILE_API, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const result = await response.json();

    if (response.status === 401) {
      showMessage("Session expired. Please sign in again.");
      saveButton.disabled = true;
      return;
    }

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Unable to load profile.");
    }

    fillProfile(result.profile);

  } catch (error) {
    console.error(error);
    showMessage(error.message || "Unable to load profile.");
  }
}

form.addEventListener("submit", async event => {
  event.preventDefault();

  const token = getToken();

  if (!token) {
    showMessage("Please sign in again.");
    return;
  }

  const updates = {};

  fields.forEach(field => {
    updates[field] =
      document.getElementById(field).value.trim();
  });

  if (!updates.full_name) {
    showMessage("Full name is required.");
    return;
  }

  for (const field of ["linkedin", "github"]) {
    if (updates[field]) {
      try {
        const url = new URL(updates[field]);

        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error();
        }
      } catch (error) {
        showMessage(`Please enter a valid ${field} URL.`);
        return;
      }
    }
  }

  saveButton.disabled = true;
  saveButton.textContent = "Saving...";

  try {
    const response = await fetch(PROFILE_API, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(updates)
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Unable to save profile.");
    }

    fillProfile(result.profile);

    showMessage(
      "Profile updated successfully!",
      true
    );

  } catch (error) {
    console.error(error);
    showMessage(error.message || "Unable to save profile.");
  } finally {
    saveButton.disabled = false;
    saveButton.textContent = "Save Changes";
  }
});

cancelButton.addEventListener("click", () => {
  fillProfile(originalProfile);
  showMessage("Changes discarded.", true);
});

loadProfile();
