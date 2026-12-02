
const API_BASE = "http://localhost:5000/api";

const api = {
    token() {
        return localStorage.getItem("token") || "";
    },

    saveSession(data) {
        if (data.token) {
            localStorage.setItem("token", data.token);
        }

        if (data.user) {
            localStorage.setItem("user", JSON.stringify(data.user));
        }
    },

    clearSession() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("selectedCareerId");
    },

    async request(path, options = {}) {
        const headers = {
            "Content-Type": "application/json",
            ...(options.headers || {})
        };

        if (this.token()) {
            headers.Authorization = `Bearer ${this.token()}`;
        }

        const response = await fetch(`${API_BASE}${path}`, {
            ...options,
            headers
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(data.message || `Request failed: ${response.status}`);
        }

        return data;
    },

    requireLogin() {
        if (!this.token()) {
            window.location.href = "../index.html?login=required";
            return false;
        }

        return true;
    }
};

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}
