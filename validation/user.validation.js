const Joi = require("joi");

const validateUser = (user) => {
  const schema = Joi.object({
    userName: Joi.string().min(3).required(),
    password: Joi.string().min(6).required(),
    phone_number: Joi.string().pattern(/^\+998\d{9}$/),
    email: Joi.string().email().required(),
    customer_id: Joi.number(),
  });

  return schema.validate(user);
};

module.exports = { validateUser };
