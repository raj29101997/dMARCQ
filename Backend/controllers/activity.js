import {
    createActivityService,
    getActivitiesService
} from "../service/activity.js";

export const createActivity = async (
    req,
    res,
    next
) => {

    try {

        // tenant directly from headers

        const tenantId =
            req.headers["x-tenant-id"];

        if (!tenantId) {

            return res.status(400).json({
                success: false,
                message: "Tenant ID Missing"
            });
        }

        const payload = {
            ...req.body,
            tenantId
        };

        const activity =
            await createActivityService(payload);

        return res.status(201).json({
            success: true,
            data: activity
        });

    } catch (err) {

        next(err);
    }
};

export const getActivities = async (
    req,
    res,
    next
) => {

    try {

        const tenantId =
            req.headers["x-tenant-id"];

        if (!tenantId) {

            return res.status(400).json({
                success: false,
                message: "Tenant ID Missing"
            });
        }

        const cursor = req.query.cursor;

        const limit = Math.min(
            Number(req.query.limit) || 20,
            50
        );

        if (
            cursor &&
            isNaN(new Date(cursor).getTime())
        ) {

            return res.status(400).json({
                success: false,
                message: "Invalid cursor"
            });
        }

        const activities =
            await getActivitiesService({
                tenantId,
                cursor,
                limit
            });

        return res.json({
            success: true,
            data: activities,
            nextCursor:
                activities.length > 0
                    ? activities[
                        activities.length - 1
                    ].createdAt
                    : null
        });

    } catch (err) {

        next(err);
    }
};