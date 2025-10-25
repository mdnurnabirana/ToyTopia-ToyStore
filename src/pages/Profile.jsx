import React, { useState, useContext } from "react";
import { AuthContext } from "../provider/AuthProvider";
import { toast } from "react-toastify";
import avatar from "../assets/avatar.png";

const Profile = () => {
  const { user, updateUserProfile } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    displayName: user?.displayName || "",
    photoURL: user?.photoURL || "",
    email: user?.email || "",
    password: "",
  });
  const [error, setError] = useState("");

  const isGoogleUser = user.providerData.some(
    (provider) => provider.providerId === "google.com"
  );

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { displayName, photoURL, email, password } = formData;

    if (!displayName) {
      setError("Name cannot be empty");
      toast.error("Name cannot be empty");
      return;
    }

    if (!isGoogleUser && password) {
      if (password.length < 6) {
        setError("Password must be at least 6 characters long.");
        toast.error("Password must be at least 6 characters long.");
        return;
      }
      if (!/[A-Z]/.test(password)) {
        setError("Password must include at least one uppercase letter.");
        toast.error("Password must include at least one uppercase letter.");
        return;
      }
      if (!/[a-z]/.test(password)) {
        setError("Password must include at least one lowercase letter.");
        toast.error("Password must include at least one lowercase letter.");
        return;
      }
    }

    updateUserProfile({
      displayName,
      photoURL,
      email: !isGoogleUser ? email : undefined,
      password: !isGoogleUser ? password : undefined,
    })
      .then(() => {
        toast.success("Profile updated successfully!");
        setIsEditing(false);
        setError("");
      })
      .catch((err) => {
        setError(err.message || "Failed to update profile");
        toast.error(err.message || "Failed to update profile");
      });
  };

  return (
    <>
      <title>ToyTopia - User Profile</title>
      <section className="max-w-11/12 mx-auto bg-primary rounded-xl shadow-md p-6 mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 min-h-100">
        <div className="flex flex-col items-center">
          <img
            referrerPolicy="no-referrer"
            src={user.photoURL || avatar}
            alt={user.displayName || "User"}
            className="w-32 h-32 rounded-full border-2 border-secondary mb-4"
          />
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="font-semibold btn-primary mt-2 px-4 py-2 rounded-full shadow-sm"
            >
              Edit Profile
            </button>
          )}
        </div>

        <div className="md:col-span-2">
          {isEditing ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-secondary font-semibold">
                  Name:
                </label>
                <input
                  type="text"
                  name="displayName"
                  value={formData.displayName}
                  onChange={handleChange}
                  className="w-full border p-2 rounded mt-1 bg-secondary text-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-secondary font-semibold">
                  Photo URL:
                </label>
                <input
                  type="text"
                  name="photoURL"
                  value={formData.photoURL}
                  onChange={handleChange}
                  className="w-full border p-2 rounded mt-1 bg-secondary text-primary"
                />
              </div>

              {!isGoogleUser && (
                <>
                  <div>
                    <label className="block text-secondary font-semibold">
                      Email:
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full border p-2 rounded mt-1 bg-secondary text-primary"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-secondary font-semibold">
                      Password:
                    </label>
                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full border p-2 rounded mt-1 bg-secondary text-primary"
                      placeholder="Leave blank to keep current password"
                    />
                  </div>
                </>
              )}

              {error && <p className="text-red-500">{error}</p>}

              <div className="flex gap-4 mt-2">
                <button
                  type="submit"
                  className="font-semibold shadow-sm btn-primary px-4 py-2 rounded-full"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setError("");
                    setFormData({
                      displayName: user.displayName || "",
                      photoURL: user.photoURL || "",
                      email: user.email || "",
                      password: "",
                    });
                  }}
                  className="btn-secondary px-4 py-2 rounded-full font-semibold shadow-sm"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-2">
              <h1 className="text-xl text-secondary font-semibold">
                Name: {user.displayName || "N/A"}
              </h1>
              <h2 className="text-lg text-secondary line-clamp-1">
                Email: {user.email || "N/A"}
              </h2>
              <h3 className="text-lg text-secondary whitespace-nowrap overflow-hidden text-ellipsis">
                Photo URL: {user.photoURL || "null"}
              </h3>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Profile;
