const API_URL = "http://localhost:3001/students";

export const getStudents = () => {
    return fetch(API_URL).then(res => res.json());
};

export const addStudent = (student) => {
    return fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student)
    }).then(res => res.json());
};

export const updateStudent = (id, student) => {
    return fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student)
    }).then(res => res.json());
};

export const deleteStudent = (id) => {
    return fetch(`${API_URL}/${id}`, { method: "DELETE" })
        .then(res => res.json());
};
