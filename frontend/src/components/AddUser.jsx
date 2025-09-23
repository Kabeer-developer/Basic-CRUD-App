import { useState } from "react";
import api from "../api";

function AddUser({ onUserAdded }) {
  const [form, setForm] = useState({ name: "", email: "", age: "" });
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
      const res = await api.post("/users", form);
      onUserAdded(res.data); // update parent with new user
      setForm({ name: "", email: "", age: "" }); // reset form
    } catch (err) {
      setError("Failed to add user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 border rounded-lg shadow mb-6 max-w-md mx-auto"
    >
      <h2 className="text-xl font-bold mb-3">Add User</h2>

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

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-green-500 text-white py-2 rounded"
      >
        {loading ? "Adding..." : "Add User"}
      </button>
    </form>
  );
}

export default AddUser;
