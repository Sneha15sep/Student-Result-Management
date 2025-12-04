import React, { useState } from "react";

function StudentForm({ initialData, onSubmit, onCancel }) {
    const [form, setForm] = useState(initialData);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(form);
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>{initialData.id ? "Edit Student" : "Add Student"}</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name: </label>
                    <input name="name" value={form.name} onChange={handleChange} required />
                </div>

                <div>
                    <label>Section: </label>
                    <input name="section" value={form.section} onChange={handleChange} required />
                </div>

                <div>
                    <label>Marks: </label>
                    <input type="number" name="marks" value={form.marks} onChange={handleChange} required />
                </div>

                <div>
                    <label>Grade: </label>
                    <input name="grade" value={form.grade} onChange={handleChange} required />
                </div>

                <button type="submit">Save</button>
                <button onClick={onCancel} style={{ marginLeft: "10px" }}>Cancel</button>
            </form>
        </div>
    );
}

export default StudentForm;
