import { useState } from "react";

const AddActivity = ({ onAdd }) => {

    const [formData, setFormData] = useState({
        actorId: "",
        actorName: "",
        type: "",
        entityId: ""
    });

    const changeHandler = (e) => {

        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const submitHandler = (e) => {

        e.preventDefault();

        onAdd(formData);

        setFormData({
            actorId: "",
            actorName: "",
            type: "",
            entityId: ""
        });
    };

    return (
        <form onSubmit={submitHandler}>

            <h2>Add Activity</h2>

            <input
                type="text"
                name="actorId"
                placeholder="Actor ID"
                value={formData.actorId}
                onChange={changeHandler}
            />

            <br />
            <br />

            <input
                type="text"
                name="actorName"
                placeholder="Actor Name"
                value={formData.actorName}
                onChange={changeHandler}
            />

            <br />
            <br />

            <input
                type="text"
                name="type"
                placeholder="Activity Type"
                value={formData.type}
                onChange={changeHandler}
            />

            <br />
            <br />

            <input
                type="text"
                name="entityId"
                placeholder="Entity ID"
                value={formData.entityId}
                onChange={changeHandler}
            />

            <br />
            <br />

            <button type="submit">
                Create Activity
            </button>

            <br />
            <br />

        </form>
    );
};

export default AddActivity;