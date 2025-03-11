import { api } from "../services/api.js";

/**
 * Represents a subscription plan and provides methods for subscription management.
 * Interacts with JSON Server API for persistence operations.
 * @example
 * const newSubscription = new Subscription(1, 'Premium', 'Full access membership', 99.99);
 * const allSubscriptions = await Subscription.getAll();
 */
class Subscription {
  /**
   * Create a Subscription instance
   * @param {string|number} id - Unique identifier for the subscription
   * @param {string} type - Subscription type/category (e.g., 'Basic', 'Premium')
   * @param {string} description - Detailed description of subscription benefits
   * @param {number} price - Monthly/annual price of the subscription
   */
  constructor(id, type, description, price) {
    this.id = id;
    this.type = type;
    this.description = description;
    this.price = price;
  }

  /**
   * Create a new subscription plan in the database
   * @param {Object} data - Subscription data to create
   * @returns {Promise<Object>} Newly created subscription object from API
   * @example
   * await Subscription.create({ type: 'Student', description: 'Discounted plan', price: 49.99 });
   */
  static async create(data) {
    return await api.create("subscriptions", data);
  }

  /**
   * Permanently delete a subscription plan
   * @param {string|number} id - ID of the subscription to delete
   * @returns {Promise<void>} Resolves when deletion is complete
   * @note Ensure no members are using this subscription before deleting
   */
  static async delete(id) {
    return await api.delete("subscriptions", id);
  }

  /**
   * Retrieve all available subscription plans
   * @returns {Promise<Array<Object>>} List of all subscription objects
   */
  static async getAll() {
    return await api.getAll("subscriptions");
  }

  /**
   * Get specific subscription plan details by ID
   * @param {string|number} id - Subscription ID to retrieve
   * @returns {Promise<Object>} Subscription object if found
   */
  static async getById(id) {
    return await api.getById("subscriptions", id);
  }

  /**
   * Update a subscription plan's details
   * @param {string|number} id - ID of the subscription to modify
   * @param {Object} data - New data to merge with existing subscription
   * @returns {Promise<Object>} Updated subscription object from API
   * @example
   * await Subscription.update(1, { price: 109.99 });
   */
  static async update(id, data) {
    return await api.update("subscriptions", id, data);
  }
}

export default Subscription;