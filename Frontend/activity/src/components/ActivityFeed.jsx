import {
    useState,
    useEffect,
    useCallback
} from "react";

import io from "socket.io-client";

import ActivityCard from "./ActivityCard";
import Loader from "./Loader";
import EmptyState from "./EmptyState";
import AddActivity from "./AddActivity";

import useInfiniteScroll from "../hooks/useInfiniteScroll";

import {
    getActivities,
    createActivity
} from "../api/activityApi";

const socket = io("http://localhost:5000", {
    query: {
        tenantId: "TENANT_1"
    }
});

const ActivityFeed = () => {

    const [activities, setActivities] = useState([]);

    const [cursor, setCursor] = useState(null);

    const [loading, setLoading] = useState(false);

    const [hasMore, setHasMore] = useState(true);

    const [filter, setFilter] = useState("");

    const fetchActivities = useCallback(async () => {

        if (loading || !hasMore) return;

        try {

            setLoading(true);

            const response = await getActivities(cursor);

            console.log(response);

            const activitiesData = Array.isArray(response.data)
                ? response.data
                : [];

            if (activitiesData.length === 0) {

                setHasMore(false);

                return;
            }

            setActivities((prev) => [
                ...prev,
                ...activitiesData
            ]);

            setCursor(response.nextCursor);

        } catch (err) {

            console.log(err.message);

        } finally {

            setLoading(false);
        }

    }, [cursor, hasMore, loading]);

    useEffect(() => {

        fetchActivities();

    }, []);

    // realtime socket

    useEffect(() => {

        socket.on("new_activity", (data) => {

            setActivities((prev) => [
                data,
                ...prev
            ]);
        });

        return () => {

            socket.off("new_activity");
        };

    }, []);

    const loaderRef = useInfiniteScroll({
        callback: fetchActivities,
        hasMore,
        loading
    });

    const filteredActivities = activities.filter((item) =>
        item.type
            ?.toLowerCase()
            .includes(filter.toLowerCase())
    );

    // optimistic update

    const addActivity = async (payload) => {

        const tempActivity = {
            _id: Date.now(),
            ...payload,
            createdAt: new Date()
        };

        // immediate UI update

        setActivities((prev) => [
            tempActivity,
            ...prev
        ]);

        try {

            const response = await createActivity(payload);

            // replace temp activity with db activity

            setActivities((prev) =>
                prev.map((item) =>
                    item._id === tempActivity._id
                        ? response.data
                        : item
                )
            );

        } catch (err) {

            // rollback

            setActivities((prev) =>
                prev.filter(
                    (item) =>
                        item._id !== tempActivity._id
                )
            );

            console.log(err.message);
        }
    };

    return (
        <div
            style={{
                width: "500px",
                margin: "auto"
            }}
        >

            <h1>
                Activity Feed
            </h1>

            <AddActivity onAdd={addActivity} />

            <input
                type="text"
                placeholder="Filter by activity type"
                value={filter}
                onChange={(e) =>
                    setFilter(e.target.value)
                }
            />

            <br />
            <br />

            {
                filteredActivities.length === 0 &&
                    !loading
                    ? (
                        <EmptyState />
                    )
                    : (
                        filteredActivities.map((activity) => (
                            <ActivityCard
                                key={activity._id}
                                activity={activity}
                            />
                        ))
                    )
            }

            {
                loading && <Loader />
            }

            <div
                ref={loaderRef}
                style={{
                    height: "20px"
                }}
            ></div>

        </div>
    );
};

export default ActivityFeed;