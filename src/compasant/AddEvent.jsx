import { useState } from "react";

export default function AddEvent(props) {
    const [showForm, setShowForm] = useState(false); 
    const [title, setTitle] = useState("");
    const [date, setDate] = useState("");
    const [location, setLocation] = useState("");
    const [type, setType] = useState("Atelier");
    const [description, setDescription] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title && date && location) {
            const eventData = {
                id: Date.now(),
                title,
                date,
                location,
                type,
                description,
                favorite: false
            };
            props.onSubmit(eventData);
            setTitle("");
            setDate("");
            setLocation("");
            setType("Atelier");
            setDescription("");
            setShowForm(false); 
        }
    };

    const formStyle = {
        display: "flex",
        flexDirection: "column",
        maxWidth: "400px",
        margin: "20px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        backgroundColor: "#f9f9f9",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        gap: "10px"
    };

    const inputStyle = {
        padding: "10px",
        borderRadius: "5px",
        border: "1px solid #ccc",
        fontSize: "14px"
    };

    const buttonStyle = {
        padding: "10px",
        borderRadius: "5px",
        border: "none",
        backgroundColor: "#007BFF",
        color: "#fff",
        fontSize: "16px",
        cursor: "pointer",
        transition: "background-color 0.3s"
    };

    return (
        <div>
            <button
                style={{ ...buttonStyle, margin: "20px auto", display: "block" }}
                onClick={() => setShowForm(!showForm)}
            >
                {showForm ? "Annuler" : "Ajouter Événement"}
            </button>

            {showForm && (
                <form onSubmit={handleSubmit} style={formStyle}>
                    <input
                        type="text"
                        placeholder="Titre"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        style={inputStyle}
                    />
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        style={inputStyle}
                    />
                    <input
                        type="text"
                        placeholder="Lieu"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        style={inputStyle}
                    />
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        style={inputStyle}
                    >
                        <option>Atelier</option>
                        <option>Conférence</option>
                        <option>Personnel</option>
                        <option>Autre</option>
                    </select>
                    <textarea
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        style={{ ...inputStyle, height: "80px" }}
                    />
                    <button type="submit" style={buttonStyle}>
                        Enregistrer
                    </button>
                </form>
            )}
        </div>
    );
}
