import Activity from "../models/activity.js";

export const createActivityService = async (
    payload
) => {

    return await Activity.create(payload);
};

export const getActivitiesService = async ({
    tenantId,
    cursor,
    limit
}) => {

    const query = {
        tenantId
    };

    if (cursor) {

        query.createdAt = {
            $lt: new Date(cursor)
        };
    }

    const activities = await Activity.find(query)
        .sort({
            createdAt: -1
        })
        .limit(limit)
        .select({
            actorId: 1,
            actorName: 1,
            type: 1,
            entityId: 1,
            metadata: 1,
            createdAt: 1
        })
        .lean();

    return activities;
};