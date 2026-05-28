import Joi from "joi";

export const createActivitySchema = Joi.object({
    actorId: Joi.string().required(),
    actorName: Joi.string().required(),
    type: Joi.string().required(),
    entityId: Joi.string().required(),
    metadata: Joi.object().optional()
});