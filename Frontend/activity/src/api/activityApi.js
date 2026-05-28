const API = "http://localhost:5000/api";

export const getActivities = async (cursor) => {

    let url = `${API}/activities?limit=20`;

    if (cursor) {
        url += `&cursor=${cursor}`;
    }

    const response = await fetch(url, {
        headers: {
            "x-tenant-id": "TENANT_1"
        }
    });

    if (!response.ok) {

        const errorData = await response.json();

        throw new Error(
            errorData.message || "Failed to fetch activities"
        );
    }

    return await response.json();
};

export const createActivity = async (payload) => {

    const response = await fetch(`${API}/activities`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-tenant-id": "TENANT_1"
        },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {

        const errorData = await response.json();

        throw new Error(
            errorData.message || "Failed to create activity"
        );
    }

    return await response.json();
};