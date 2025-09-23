import { useEffect, useState } from "react";
import api from "../api";
import AddUser from "./AddUser";
import EditUser from "./EditUser";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingUser, setEditingUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      setError("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleUserAdded = (newUser) => {
    setUsers((prev) => [...prev, newUser]);
  };

  const handleUserUpdated = (updatedUser) => {
    setUsers((prev) =>
      prev.map((u) => (u._id === updatedUser._id ? updatedUser : u))
    );
    setEditingUser(null); // exit edit mode
  };

  const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this user?")) return;
  try {
    await api.delete(`/users/${id}`);
    setUsers((prev) => prev.filter((user) => user._id !== id));
  } catch (err) {
    alert("Failed to delete user");
  }
};


  if (loading) return <p className="text-center mt-4">Loading...</p>;
  if (error) return <p className="text-center mt-4 text-red-500">{error}</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      {editingUser ? (
        <EditUser
          user={editingUser}
          onUserUpdated={handleUserUpdated}
          onCancel={() => setEditingUser(null)}
        />
      ) : (
        <AddUser onUserAdded={handleUserAdded} />
      )}

      <h2 className="text-2xl font-bold mb-4">User List</h2>
      <div className="space-y-3">
        {users.map((user) => (
          <div
            key={user._id}
            className="p-4 border rounded-lg shadow-sm flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-gray-600">{user.email}</p>
              <p className="text-sm">Age: {user.age}</p>
            </div>
            <div className="space-x-2">
              <button
                onClick={() => setEditingUser(user)}
                className="px-3 py-1 bg-blue-500 text-white rounded"
              >
                Edit
              </button>
              <button onClick={() => handleDelete(user._id) }className="px-3 py-1 bg-red-500 text-white rounded">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;
