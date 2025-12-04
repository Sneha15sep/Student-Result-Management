import React from "react";

function StudentList({ students, onLoad, onAdd, onEdit, onDelete, onDetails }) {
    return (
        <div style={{ padding: "20px" }}>
            <h2>Student List</h2>

            <button onClick={onLoad}>Load Students</button>
            <button onClick={onAdd} style={{ marginLeft: "10px" }}>Add Student</button>

            <table border="1" cellPadding="10" style={{ marginTop: "20px", width: "100%" }}>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Section</th>
                        <th>Marks</th>
                        <th>Grade</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {students.length === 0 ? (
                        <tr>
                            <td colSpan="5" align="center">No data available</td>
                        </tr>
                    ) : (
                        students.map((s) => (
                            <tr key={s.id}>
                                <td>{s.name}</td>
                                <td>{s.section}</td>
                                <td>{s.marks}</td>
                                <td>{s.grade}</td>
                                <td>
                                    <button className="action-btn edit" onClick={() => onEdit(s)}>Edit</button>
<button className="action-btn delete" onClick={() => onDelete(s.id)}>Delete</button>
<button className="action-btn view" onClick={() => onDetails(s)}>View</button>

                                </td>
                            </tr>
                        ))
                    )}
                </tbody>

            </table>
        </div>
    );
}

export default StudentList;
