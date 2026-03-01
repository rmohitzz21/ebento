/**
 * Standardized API success response.
 * All endpoints send responses through this helper for consistency.
 */
class ApiResponse {
  constructor(statusCode, message, data = null) {
    this.statusCode = statusCode;
    this.success = statusCode >= 200 && statusCode < 300;
    this.message = message;
    if (data !== null) this.data = data;
  }

  /**
   * Send response via Express res object.
   */
  send(res) {
    return res.status(this.statusCode).json({
      success: this.success,
      message: this.message,
      ...(this.data !== undefined ? { data: this.data } : {}),
    });
  }
}

module.exports = ApiResponse;
