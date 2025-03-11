import { api } from "../services/api.js";
import Member from "./Member.js";

/**
 * Represents a member payment record and provides payment-related operations.
 * Interacts with JSON Server API for persistence and financial calculations.
 * @example
 * const payment = new Payment(1, 123, 99.99, Date.now());
 * const monthlyRevenue = await Payment.getMonthlyRevenue(startOfMonth, endOfMonth);
 */
class Payment {
  /**
   * Create a Payment instance
   * @param {string|number} id - Unique payment identifier
   * @param {string|number} memberId - ID of associated member
   * @param {number} amount - Payment amount in currency units
   * @param {number} date - Transaction timestamp (milliseconds since epoch)
   */
  constructor(id, memberId, amount, date) {
    this.id = id;
    this.memberId = memberId;
    this.amount = amount;
    this.date = date;
  }

  /**
   * Record a new payment in the system
   * @param {Object} data - Payment data to create
   * @returns {Promise<Object>} Newly created payment object from API
   * @note This function calls updateEndDate on Member class to update the end-date of the subscription of the member who paid
   * @example
   * await Payment.create({ memberId: 123, amount: 99.99, date: Date.now() });
   */
  static async create(data) {
    await Member.updateEndDate(data.memberId);
    return await api.create("payments", data);
  }

  /**
   * Update a payment's information
   * @param {string|number} id - ID of the payment to update
   * @param {Object} data - New data to merge with existing payment data
   * @returns {Promise<Object>} Updated payment object from API
   */
  static async update(id, data) {
    return await api.update("payments", id, data);
  }

  /**
   * Remove a payment record
   * @param {string|number} id - ID of payment to delete
   * @returns {Promise<void>} Resolves when deletion completes
   * @note Historical financial reports might be affected by deletions
   */
  static async delete(id) {
    return await api.delete("payments", id);
  }

  /**
   * Retrieve all payment records
   * @returns {Promise<Array<Object>>} Complete list of payment records
   */
  static async getAll() {
    return await api.getAll("payments");
  }

  /**
   * Get payment history for a specific member
   * @param {string|number} memberId - Member ID to filter payments
   * @returns {Promise<Array<Object>>} Filtered list of member's payments
   * @note This performs client-side filtering after fetching all payments
   */
  static async getByMemberId(memberId) {
    const payments = await api.getAll("payments");
    return payments.filter((p) => p.memberId === memberId);
  }

  /**
   * Calculate total revenue within a date range
   * @param {number} start - Start timestamp (inclusive)
   * @param {number} end - End timestamp (inclusive)
   * @returns {Promise<number>} Sum of payment amounts in the period
   * @example
   * const janRevenue = await Payment.getMonthlyRevenue(1643673600000, 1646092800000);
   */
  static async getMonthlyRevenue(start, end) {
    const payments = await api.getAll("payments");
    return payments
      .filter((p) => p.date >= start && p.date <= end)
      .reduce((total, p) => total + p.amount, 0);
  }
}

export default Payment;
