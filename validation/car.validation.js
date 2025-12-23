const Joi = require('joi')


const validateCar=(car)=>{
  const schema=Joi.object({
      title: Joi.string().required().trim().min(5).max(30),
  model: Joi.string().required().trim().min(1).max(30),
  color: Joi.string(),
  description: Joi.string(),
  charging: Joi.string(),
  weight: Joi.number(),
  gasoline: Joi.string().optional(),
  yearMachine: Joi.number().optional(),
  price: Joi.number(),
  carType: Joi.string(),
  horsePower: Joi.number(),
  });
  return schema.validate(car)
};
module.exports={
  validateCar
}