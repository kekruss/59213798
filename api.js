const BASE_URL = 'http://localhost:3001';

export const api = {
  async get(url) {
    const response = await fetch(`${BASE_URL}${url}`);
    return await response.json();
  },

  async post(url, data) {
    const response = await fetch(`${BASE_URL}${url}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return await response.json();
  },

  async put(url, data) {
    const response = await fetch(`${BASE_URL}${url}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return await response.json();
  },

  async delete(url) {
    const response = await fetch(`${BASE_URL}${url}`, {
      method: 'DELETE',
    });
    return await response.json();
  }
};