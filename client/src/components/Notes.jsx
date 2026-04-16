import { useState, useEffect } from "react";

function Notes() {

    const [note, setNote] = useState("")
    const [notes, setNotes] = useState([])
    const [editId, setEditId] = useState(null)

    const fetchNotes = async () => {
        try {
            const token = localStorage.getItem("token")
            const res = await fetch("http://localhost:3000/notes", {
                headers: {
                    Authorization: token,
                },
            })
            const data = await res.json()
            console.log(data)
            setNotes(data)
        } catch (err) {
            console.log(err)
        }

    }

    useEffect(() => {
        fetchNotes()
    }, [])

    const handleEdit = async (id, text) => {
        setEditId(id)
        setNote(text)
    }

    const handleAddorUpdate = async () => {
        try {
            const token = localStorage.getItem("token")
            if (!note) return
            if (editId) {
                await fetch(`http://localhost:3000/notes/${editId}`, {
                    method: 'PUT',
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: token,
                    },
                    body: JSON.stringify({
                        text: note,
                    })
                })
                setEditId(null)
            }
            else {
                await fetch('http://localhost:3000/notes', {
                    method: 'POST',
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: token,
                    },
                    body: JSON.stringify({
                        text: note
                    })
                })
            }
            setNote("")
            fetchNotes()
        } catch (err) {
            console.log(err)
        }
    }

    const handleDelete = async (id) => {
        try {
            const token = localStorage.getItem("token")
            await fetch(`http://localhost:3000/notes/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: token
                }
            })
            fetchNotes()
        } catch (err) {
            console.log(err)
        }
    }

    const handleLogout = () => {
        localStorage.removeItem("token")
        window.location.reload()
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            {/* 🔷 Header */}
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-gray-800">My Notes 📝</h2>

                <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                >
                    Logout
                </button>
            </div>

            {/* 🔷 Input Section */}
            <div className="flex gap-3 mb-6">
                <input
                    type="text"
                    placeholder="Enter a note..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="flex-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />

                <button
                    onClick={handleAddorUpdate}
                    className="bg-blue-500 text-white px-5 rounded-lg hover:bg-blue-600 transition"
                >
                    {editId ? "Update" : "Add"}
                </button>
            </div>

            {/* 🔷 Notes List */}
            <ul className="space-y-4">
                {notes.map((note) => (
                    <li
                        key={note._id}
                        className="bg-white p-4 rounded-xl shadow flex justify-between items-center"
                    >
                        <span className="text-gray-700">{note.text}</span>

                        <div className="flex gap-2">
                            <button
                                onClick={() => handleEdit(note._id, note.text)}
                                className="bg-yellow-400 px-3 py-1 rounded-lg hover:bg-yellow-500 transition"
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => handleDelete(note._id)}
                                className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
                            >
                                Delete
                            </button>
                        </div>
                    </li>
                ))}
            </ul>

        </div>
    );
}

export default Notes