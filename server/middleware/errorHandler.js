const { StatusCodes } = require("http-status-codes");

const errorHandler = (err, req, res, next) => {
  let customError = {
    status: err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR,
    message: err.message || "Something went wrong, please try again later",
  };
  if (err.name === "ValidationError") {
    customError.message = Object.values(err.errors)
      .map((item) => item.message)
      .join(", ");
    customError.status = StatusCodes.BAD_REQUEST;
  }
  if (err.code && err.code === 11000) {
    customError.message = `Duplicate value entered for ${Object.keys(
      err.keyValue
    )} field, please choose another value.`;
    customError.status = StatusCodes.BAD_REQUEST;
  }
  if (err.name === "CastError") {
    customError.message = `No item found with id : ${err.value}`;
    customError.status = StatusCodes.NOT_FOUND;
  }
  if (err.name === "MongoError" && err.code === 8000) {
    customError.message = `Database connection error, please try again later.`;
    customError.status = StatusCodes.SERVICE_UNAVAILABLE;
  }
  return res.status(customError.status).json({ message: customError.message });
};

module.exports = errorHandler;
