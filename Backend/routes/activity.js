import express from "express";

import {
    createActivity,
    getActivities
} from "../controllers/activity.js";

import { validate } from "../middlewares/validator.js";

import {
    createActivitySchema
} from "../validators/activity.js";

const router = express.Router();

router.post(
    "/activities",
    validate(createActivitySchema),
    createActivity
);

router.get(
    "/activities",
    getActivities
);

export default router;