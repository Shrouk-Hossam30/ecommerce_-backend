const joi = require("joi"); //دي مكتبة بتتأكد إن الداتا صح قبل ما تدخل
const registerSchema = joi.object({
username: joi.string().min(4).max(20).required(),
email: joi.string().email().required(),
password: joi.string.min(6).required(),
role : joi.string().valid("user","admin")
});
const loginSchema = joi.object({
    email: joi.string().email().required,
});
MediaSourceHandle.export = {
    registerSchema,
    loginSchema,
};

//Joi بيقول:
 //مش هدخل الداتا غير لما تكون مضبوطه