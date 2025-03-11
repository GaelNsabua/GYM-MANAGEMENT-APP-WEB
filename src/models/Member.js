import { api } from "../services/api.js";

/**
 * Represents a gym member and provides methods for member management.
 * Interacts with JSON Server API for persistence operations.
 * @example
 * const newMember = new Member(1, 'John Doe', 'M001', 'john@email.com', ...);
 * const createdMember = await Member.create(memberData);
 */
class Member {
  /**
   * Create a Member instance
   * @param {string|number} id - Unique identifier for the member
   * @param {string} name - Full name of the member
   * @param {string} code - Member identification code
   * @param {string} contact - Contact information (email/phone)
   * @param {string|number} subscriptionId - Associated subscription plan ID
   * @param {number} startDate - Subscription start date (timestamp)
   * @param {number} endDate - Subscription end date (timestamp)
   * @param {number} registrationDate - Registration date (timestamp)
   * @param {boolean} [isActive=true] - Membership status flag
   */
  constructor(
    id,
    name,
    code,
    contact,
    subscriptionId,
    startDate,
    endDate,
    registrationDate,
    isActive = true
  ) {
    this.id = id;
    this.name = name;
    this.code = code;
    this.contact = contact;
    this.subscriptionId = subscriptionId;
    this.startDate = startDate;
    this.endDate = endDate;
    this.registrationDate = registrationDate;
    this.isActive = isActive;
  }

  /**
   * Create a new member in the database
   * @param {Object} data - Member data to create
   * @returns {Promise<Object>} Newly created member object from API
   */
  static async create(data) {
    return await api.create("members", data);
  }

  /**
   * Delete a member from the database
   * @param {string|number} id - ID of the member to delete
   * @returns {Promise<void>} Resolves when deletion is complete
   */
  static async delete(id) {
    return await api.delete("members", id);
  }

  /**
   * Retrieve all members from the database
   * @returns {Promise<Array<Object>>} List of all member objects
   */
  static async getAll() {
    return await api.getAll("members");
  }

  /**
   * Get a specific member by ID
   * @param {string|number} id - Member ID to retrieve
   * @returns {Promise<Object>} Member object if found
   */
  static async getById(id) {
    return await api.getById("members", id);
  }

  /**
   * Find a member by their subscription ID
   * @param {string|number} subscriptionId - Subscription ID to search for
   * @returns {Promise<?Object>} Member object or null if not found
   * @note This performs client-side filtering after fetching all members
   */
  static async getBySubscriptionId(subscriptionId) {
    const members = await api.getAll("members");
    return members.find((m) => m.subscriptionId === subscriptionId) || null;
  }

  /**
   * Update a member's information
   * @param {string|number} id - ID of the member to update
   * @param {Object} data - New data to merge with existing member data
   * @returns {Promise<Object>} Updated member object from API
   */
  static async update(id, data) {
    return await api.update("members", id, data);
  }

  /**
   * Update the specified member's end-date of the subscription
   * @param {string|number} id - ID of the member to update
   * @note This fetches all members and filter based on the ID to find the specified member and update the end-date
   */
  static async updateEndDate(id) {
    const members = await api.getAll("members");
    const member = members.filter((m) => m.id === id)[0];
    const newEndDate = member.endDate + 30 * 24 * 60 * 60 * 1000;
    member.endDate = newEndDate;
    await api.update("members", id, member);
  }

  /**
   * Get total number of registered members
   * @returns {Promise<number>} Total member count
   * @note This fetches all members and counts client-side
   */
  static async getTotalMembersCount() {
    const members = await api.getAll("members");
    return members.length;
  }

  /**
   * Count members with active status
   * @returns {Promise<number>} Number of active members
   * @see Member.isActive
   */
  static async getActiveMembersCount() {
    const members = await api.getAll("members");
    return members.filter((m) => m.isActive).length;
  }

  /**
   * Count members with expired subscriptions
   * @returns {Promise<number>} Number of inactive members
   * @note Determines inactivity based on endDate <= current time
   */
  static async getInactiveMembersCount() {
    const members = await api.getAll("members");
    const currentTime = Date.now();
    return members.filter((m) => m.endDate <= currentTime).length;
  }
}

export default Member;
