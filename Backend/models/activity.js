import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
    {
        tenantId: {
            type: String,
            required: true,
            index: true
        },

        actorId: {
            type: String,
            required: true
        },

        actorName: {
            type: String,
            required: true
        },

        type: {
            type: String,
            required: true
        },

        entityId: {
            type: String,
            required: true
        },

        metadata: {
            type: Object,
            default: {}
        }
    },
    {
        timestamps: {
            createdAt: true,
            updatedAt: false
        }
    }
);

activitySchema.index({
    tenantId: 1,
    createdAt: -1
});

const Activity = mongoose.model("Activity", activitySchema);

export default Activity;