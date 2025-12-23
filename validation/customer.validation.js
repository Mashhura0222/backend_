const Joi=require("joi");

const validationCustomer=(customer)=>{
  const schema=Joi.object({
    name:Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    address:Joi.string().required(),
  });
  return schema.validate(customer);

}
module.exports={validationCustomer}