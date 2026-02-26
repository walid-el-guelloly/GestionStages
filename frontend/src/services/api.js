const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

export async function loginRequest(email, password) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    let errorMessage = "Login failed";
    try {
      const errorData = await response.json();
      if (errorData?.message) {
        errorMessage = errorData.message;
      }
    } catch {
      // ignore
    }
    throw new Error(errorMessage);
  }

  return response.json();
}

export async function getAdminStats(token) {
  const response = await fetch(`${API_BASE_URL}/admin/stats`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to load admin stats");
  }

  return response.json();
}

// ===== Annonces =====

export async function getAnnonces(token) {
  const response = await fetch(`${API_BASE_URL}/annonces`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to load announcements");
  }

  return response.json();
}

export async function createAnnonce(token, payload) {
  const response = await fetch(`${API_BASE_URL}/annonces`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let message = "Failed to create announcement";
    try {
      const err = await response.json();
      if (err?.message) message = err.message;
    } catch {
      // ignore
    }
    // important : toujours lancer l'erreur après traitement
    throw new Error(message);
  }

  return response.json();
}

export async function updateAnnonce(token, id, payload) {
  const response = await fetch(`${API_BASE_URL}/annonces/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let message = "Failed to update announcement";
    try {
      const err = await response.json();
      if (err?.message) message = err.message;
    } catch {
      // ignore
    }
    throw new Error(message);
  }

  return response.json();
}

export async function deleteAnnonce(token, id) {
  const response = await fetch(`${API_BASE_URL}/annonces/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    let message = "Failed to delete announcement";
    try {
      const err = await response.json();
      if (err?.message) message = err.message;
    } catch {
      // ignore
    }
    throw new Error(message);
  }

  return response.json(); // { message: "Announcement deleted successfully" }
}