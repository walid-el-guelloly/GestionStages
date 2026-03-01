const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

export async function loginRequest(email, password) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    let errorMessage = "Login failed";
    try {
      const errorData = await response.json();
      if (errorData?.message) errorMessage = errorData.message;
    } catch {
      throw new Error(errorMessage);
    }
  }

  return response.json();
}

export async function getAdminStats(token) {
  const response = await fetch(`${API_BASE_URL}/admin/stats`, {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!response.ok) {
    throw new Error("Failed to load admin stats");
  }

  return response.json();
}

// ========== Annonces ==========

export async function getAnnonces(token, page = 1) {
  const url = new URL(`${API_BASE_URL}/annonces`);
  url.searchParams.set("page", page.toString());

  const response = await fetch(url.toString(), {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!response.ok) {
    throw new Error("Failed to load announcements");
  }

  return response.json(); // structure de pagination Laravel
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
      throw new Error(message);
    }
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
      throw new Error(message);
    }
  }

  return response.json();
}

export async function deleteAnnonce(token, id) {
  const response = await fetch(`${API_BASE_URL}/annonces/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!response.ok) {
    let message = "Failed to delete announcement";
    try {
      const err = await response.json();
      if (err?.message) message = err.message;
    } catch {
      throw new Error(message);
    }
  }

  return response.json();
}

export async function getFilieres(token) {
  const headers = {};
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}/filieres`, {
    method: "GET",
    headers,
  });

  if (!response.ok) {
    throw new Error("Failed to load programmes");
  }

  return response.json();
}

export async function createStage(token, payload) {
  const response = await fetch(`${API_BASE_URL}/stages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let message = "Failed to declare internship";
    try {
      const err = await response.json();
      if (err?.message) message = err.message;
    } catch {
      throw new Error(message);
    }
  }

  return response.json(); // stage créé
}

export async function getMyStage(token) {
  const response = await fetch(`${API_BASE_URL}/stages/me`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 404) {
    return null; // aucun stage déclaré
  }

  if (!response.ok) {
    let message = "Failed to load internship";
    try {
      const err = await response.json();
      if (err?.message) message = err.message;
    } catch {
      throw new Error(message);
    }
  }

  return response.json(); // stage
}

export async function registerStudent(payload) {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let message = "Registration failed";

    try {
      const err = await response.json();

      // message global
      if (err?.message) message = err.message;

      // message de validation (on prend le premier)
      if (err?.errors) {
        const firstKey = Object.keys(err.errors)[0];
        if (firstKey && err.errors[firstKey][0]) {
          message = err.errors[firstKey][0];
        }
      }
    } catch {
      // si on n'arrive pas à parser le JSON, on garde "Registration failed"
    }

    // Très important : on lève l'erreur ici,
    // pour NE PAS exécuter "return response.json();" ensuite
    throw new Error(message);
  }

  // Succès : on lit le body UNE SEULE FOIS ici
  return response.json(); // { token, token_type, expires_in, user }
}

export async function getStages(token, page = 1) {
  const url = new URL(`${API_BASE_URL}/stages`);
  url.searchParams.set("page", page.toString());

  const response = await fetch(url.toString(), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to load internships");
  }

  return response.json(); // structure de pagination Laravel
}

export async function getMyDocumentRequests(token, page = 1) {
  const url = new URL(`${API_BASE_URL}/document-requests`);
  url.searchParams.set("page", page.toString());

  const response = await fetch(url.toString(), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to load document requests");
  }

  return response.json(); // pagination
}

export async function createDocumentRequest(token, payload) {
  const response = await fetch(`${API_BASE_URL}/document-requests`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let message = "Failed to create document request";
    try {
      const err = await response.json();
      if (err?.message) message = err.message;
    } catch {
      throw new Error(message);
    }
  }

  return response.json(); // demande créée
}

// Téléchargement stagiaire : on utilise fetch + blob
export async function downloadDocumentRequest(token, id) {
  const response = await fetch(
    `${API_BASE_URL}/document-requests/${id}/download`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  if (!response.ok) {
    let message = "Failed to download document";
    try {
      const err = await response.json();
      if (err?.message) message = err.message;
    } catch {
      throw new Error(message);
    }
  }

  const blob = await response.blob();
  return blob;
}

// Liste des demandes pour l'admin
export async function getAdminDocumentRequests(token, page = 1, status = "") {
  const url = new URL(`${API_BASE_URL}/admin/document-requests`);
  url.searchParams.set("page", page.toString());
  if (status) {
    url.searchParams.set("status", status);
  }

  const response = await fetch(url.toString(), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to load document requests");
  }

  return response.json(); // pagination Laravel
}

// Upload du PDF par l'admin
export async function uploadAdminDocument(token, id, file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(
    `${API_BASE_URL}/admin/document-requests/${id}/upload`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        // ne pas mettre Content-Type, fetch s'en charge pour FormData
      },
      body: formData,
    },
  );

  if (!response.ok) {
    let message = "Failed to upload document";
    try {
      const err = await response.json();
      if (err?.message) message = err.message;
    } catch {
      throw new Error(message);
    }
  }

  return response.json(); // demande mise à jour
}
