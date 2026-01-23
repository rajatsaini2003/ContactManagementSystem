
const validateParams = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.params);
    if (error) {
      return next(error);
    }
    next();
  };
};
module.exports = validateParams
