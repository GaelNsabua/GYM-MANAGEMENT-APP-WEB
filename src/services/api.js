// Base URL for the JSON Server API endpoint
const BASE_URL = "http://localhost:5000";

// API service object containing CRUD operations
export const api = {
  /**
   * Fetches all entries from a specified resource
   * @param {string} resource - The resource endpoint name (e.g., 'posts', 'users')
   * @returns {Promise<Array>} JSON response containing all entries
   */
  async getAll(resource) {
    const response = await fetch(`${BASE_URL}/${resource}`);
    return response.json();
  },

  /**
   * Fetches a single entry by ID from a specified resource
   * @param {string} resource - The resource endpoint name
   * @param {string|number} id - ID of the entry to retrieve
   * @returns {Promise<Object>} JSON response containing the requested entry
   */
  async getById(resource, id) {
    const response = await fetch(`${BASE_URL}/${resource}/${id}`);
    return response.json();
  },

  /**
   * Creates a new entry in the specified resource
   * @param {string} resource - The resource endpoint name
   * @param {Object} data - The data to be created
   * @returns {Promise<Object>} JSON response containing the newly created entry
   */
  async create(resource, data) {
    const response = await fetch(`${BASE_URL}/${resource}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  /**
   * Updates an existing entry in the specified resource
   * @param {string} resource - The resource endpoint name
   * @param {string|number} id - ID of the entry to update
   * @param {Object} data - New data to replace existing entry
   * @returns {Promise<Object>} JSON response containing the updated entry
   */
  async update(resource, id, data) {
    const response = await fetch(`${BASE_URL}/${resource}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  /**
   * Deletes an entry from the specified resource
   * @param {string} resource - The resource endpoint name
   * @param {string|number} id - ID of the entry to delete
   * @returns {Promise<void>} No return value, just waits for request completion
   */
  async delete(resource, id) {
    await fetch(`${BASE_URL}/${resource}/${id}`, { method: "DELETE" });
  },
};