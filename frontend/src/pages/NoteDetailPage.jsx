import { ArrowLeftIcon, Loader, Trash } from "lucide-react";
import toast from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../lib/axios";

const NoteDetailPages = () => {
    const [note, setNote] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        const fetchNote = async () => {
            try {
                const res = await api.get(`/notes/${id}`);
                setNote(res.data);
            } catch (error) {
                console.error("Error fetching note details:", error);
                toast.error("Failed to fetch note details. Please try again later.");
            } finally {
                setLoading(false);   
            }
        };
        fetchNote();
    }, [id]);

    
    const handleDelete = async () => {
        if (window.confirm("Are you sure you want to delete this note?")) {
            try {
                await api.delete(`/notes/${id}`);
                toast.success("Note deleted successfully!");
                navigate("/");
            } catch (error) {
                console.error("Error deleting note:", error);
                toast.error("Failed to delete note. Please try again.");
            }
        }
    };

    const handleSave = async () => {
        if (!note.title.trim() || !note.content.trim()) {
            toast.error("Please add a title or content."); 
            return;
        }
        setSaving(true);
        try {
            await api.put(`/notes/${id}`,note);
            toast.success("Note updated successfully!");
            navigate("/");
        } catch (error) {
            console.log("Error updating note:", error);
            toast.error("Failed to update note. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-base-200 flex items-center justify-center">
                <Loader className="animate-spin size-10" />
            </div>
        );
    }

    if (!note) {
        return (
            <div className="min-h-screen bg-base-200 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Note not found</h2>
                    <Link to="/" className="btn btn-primary">Back to Notes</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-base-200">
            <div className="container mx-auto px-4 py-8">
                <div className="max-w-2xl mx-auto">
                    <div className="flex items-center justify-between mb-6">
                        <Link to="/" className="btn btn-ghost">
                            <ArrowLeftIcon className="h-5 w-5" />
                            Back to Notes
                        </Link>
                        <button onClick={handleDelete} className="btn btn-error btn-outline">
                            <Trash className="h-5 w-5" />
                            Delete Note
                        </button>
                    </div>

                    <div className="card bg-base-100">
                        <div className="card-body">
                            <div className="form-control mb-4">
                                <label className="label">
                                    <span className="label-text">Title</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="Note title"
                                    className="input input-bordered"
                                    value={note.title}
                                    onChange={(e) => setNote({ ...note, title: e.target.value })}
                                />
                            </div>
                            <div className="form-control mb-4">
                                <label className="label">
                                    <span className="label-text">Content</span>
                                </label>
                                <textarea
                                    placeholder="Note content"
                                    className="textarea textarea-bordered h-32"
                                    value={note.content}
                                    onChange={(e) => setNote({ ...note, content: e.target.value })}
                                />
                            </div>
                            <div className="card-action justify-end"></div>
                            <button className="btn btn-primary" disabled={saving} onClick={handleSave}>
                                {saving ? "Saving..." : "Save Changes"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NoteDetailPages;