import React from "react";

const ActivityCard = React.memo(({ activity }) => {

    return (
        <div
            style={{
                border: "1px solid gray",
                padding: "10px",
                marginBottom: "10px"
            }}
        >

            <h3>
                {activity.actorName}
            </h3>

            <p>
                Activity Type:
                {" "}
                {activity.type}
            </p>

            <p>
                Entity:
                {" "}
                {activity.entityId}
            </p>

            <small>
                {
                    new Date(
                        activity.createdAt
                    ).toLocaleString()
                }
            </small>

        </div>
    );
});

export default ActivityCard;