class ExpressError extends Error {
  constructor(statuscode, msg) {
    super(msg);
    this.statuscode = statuscode;
  }
}

module.exports = ExpressError;
