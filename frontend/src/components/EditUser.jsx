import { useState } from "react";
import api from "../api";

function EditUser({ user, onUserUpdated, onCancel }) {
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    age: user.age,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.put(`/users/${user._id}`, form);
      onUserUpdated(res.data);
    } catch (err) {
      setError("Failed to update user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 border rounded-lg shadow mb-6 max-w-md mx-auto"
    >
      <h2 className="text-xl font-bold mb-3">Edit User</h2>

      <input
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Name"
        required
        className="w-full p-2 border rounded mb-2"
      />

      <input
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
        required
        className="w-full p-2 border rounded mb-2"
      />

      <input
        type="number"
        name="age"
        value={form.age}
        onChange={handleChange}
        placeholder="Age"
        required
        className="w-full p-2 border rounded mb-2"
      />

      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-blue-500 text-white py-2 rounded"
        >
          {loading ? "Updating..." : "Update"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-gray-400 text-white py-2 rounded"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default EditUser;
