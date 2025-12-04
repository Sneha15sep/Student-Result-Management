import React, { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import "./App.css";   // <<< IMPORTANT: Styling will NOT work without this

import {
    getStudents,
    addStudent,
    updateStudent,
    deleteStudent
} from "./services/studentService";

function App() {
    const [students, setStudents] = useState([]);
    const [screen, setScreen] = useState("list");
    const [selected, setSelected] = useState(null);

    const loadData = () => {
        getStudents().then(data => setStudents(data));
    };

    const handleAdd = () => {
        setSelected({ name: "", section: "", marks: "", grade: "" });
        setScreen("form");
    };

    const handleEdit = (student) => {
        setSelected(student);
        setScreen("form");
    };

    const handleDelete = (id) => {
        deleteStudent(id).then(() => alert("Student Deleted"));
    };

    const handleDetails = (student) => {
        setSelected(student);
        setScreen("details");
    };

    const handleSubmit = (formData) => {
        if (formData.id) {
            updateStudent(formData.id, formData).then(() => alert("Updated Successfully"));
        } else {
            addStudent(formData).then(() => alert("Student Added"));
        }
        setScreen("list");
    };

    return (
        <div className="app-container">
            {screen === "list" && (
                <StudentList
                    students={students}
                    onLoad={loadData}
                    onAdd={handleAdd}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onDetails={handleDetails}
                />
            )}

            {screen === "form" && (
                <StudentForm
                    initialData={selected}
                    onSubmit={handleSubmit}
                    onCancel={() => setScreen("list")}
                />
            )}

            {screen === "details" && (
                <StudentDetails
                    student={selected}
                    onBack={() => setScreen("list")}
                />
            )}
        </div>
    );
}

export default App;
