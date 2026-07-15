import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";
import LoadingSpinner from "../common/LoadingSpinner";

const ManageUsers = () => {

  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {

    const value = search.toLowerCase();

    setFilteredUsers(
      users.filter(
        (u) =>
          u.name?.toLowerCase().includes(value) ||
          u.email?.toLowerCase().includes(value) ||
          u.phone?.toLowerCase().includes(value)
      )
    );

  }, [search, users]);

  const loadUsers = async () => {

    try {

      const res = await api.get("/admin/users");

      setUsers(res.data);
      setFilteredUsers(res.data);

    } catch (err) {

      console.error(err);
      alert("Failed to load users");

    } finally {

      setLoading(false);

    }

  };

  const toggleUser = async (user) => {

    try {

      await api.put(`/admin/users/${user.id}`, {

        enabled: !user.enabled,

      });

      setUsers((prev) =>
        prev.map((u) =>
          u.id === user.id
            ? {
                ...u,
                enabled: !u.enabled,
              }
            : u
        )
      );

    } catch (err) {

      console.error(err);

      alert("Unable to update user");

    }

  };

  const getRole = (roles) => {

    if (!roles || roles.length === 0) return "-";

    return roles
      .map((r) =>
        typeof r === "string"
          ? r.replace("ROLE_", "")
          : r.name.replace("ROLE_", "")
      )
      .join(", ");

  };

  if (loading) return <LoadingSpinner />;

  return (

    <div className="container-fluid">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2 className="fw-bold">
          Manage Users
        </h2>

      </div>

      <div className="card shadow">

        <div className="card-body">

          <div className="row mb-3">

            <div className="col-md-4">

              <input
                type="text"
                className="form-control"
                placeholder="Search User..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

            </div>

          </div>

          <div className="table-responsive">

            <table className="table table-bordered table-hover align-middle">

              <thead className="table-dark">

                <tr>

                  <th>ID</th>

                  <th>Name</th>

                  <th>Email</th>

                  <th>Phone</th>

                  <th>Gender</th>

                  <th>Role</th>

                  <th>Status</th>

                  <th width="130">
                    Action
                  </th>

                </tr>

              </thead>

              <tbody>

                {filteredUsers.length === 0 && (

                  <tr>

                    <td colSpan="8" className="text-center">

                      No Users Found

                    </td>

                  </tr>

                )}

                {filteredUsers.map((user) => (

                  <tr key={user.id}>

                    <td>{user.id}</td>

                    <td>{user.name}</td>

                    <td>{user.email}</td>

                    <td>{user.phone}</td>

                    <td>{user.gender}</td>

                    <td>{getRole(user.roles)}</td>

                    <td>

                      {user.enabled ? (

                        <span className="badge bg-success">
                          Active
                        </span>

                      ) : (

                        <span className="badge bg-danger">
                          Disabled
                        </span>

                      )}

                    </td>

                    <td>

                      <button
                        className={`btn btn-sm ${
                          user.enabled
                            ? "btn-danger"
                            : "btn-success"
                        }`}
                        onClick={() => toggleUser(user)}
                      >
                        {user.enabled
                          ? "Disable"
                          : "Enable"}
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

  );

};

export default ManageUsers;