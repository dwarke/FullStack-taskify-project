
import { useEffect, useState, type FormEvent } from "react"
import { INDIAN_STATES, type UserProfile } from "../../types"
import { Form } from "react-router-dom";
const baseUrl = import.meta.env.VITE_BASE_URL;

const Profile = () => {
  const token = localStorage.getItem("token");
  const parsedToken = token ? JSON.parse(token) : "";
  const [, setSelectedFile] = useState<string>("");

  const [profileData, setProfileData] = useState<UserProfile>({
    name: '',
    email: '',
    phone: '',
    profile: '',
    gender: '',
    DOB: '',
    role: '',
    city: '',
    state: '',
  })


  const formatDateToInput = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toISOString().split("T")[0]; // YYYY-MM-DD
  };

  useEffect(() => {
    const getProfileData = async () => {
      const res = await fetch(`${baseUrl}userProfile`, {
        headers: {
          authorization: parsedToken
        },
      })
      const data = await res.json()
      setProfileData(data.data);
    }
    getProfileData();
  }, [parsedToken])

  const handleProfileData = async (e: FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", profileData.name);
    formData.append("email", profileData.email);
    formData.append("phone", profileData.phone);
    formData.append("gender", profileData.gender);
    formData.append("DOB", formatDateToInput(profileData.DOB));
    formData.append("role", profileData.role);
    formData.append("city", profileData.city);
    formData.append("state", profileData.state);

    // Append selected file
    const fileInput = document.getElementById("profileUpload") as HTMLInputElement;
    if (fileInput.files?.[0]) {
      formData.append("profile", fileInput.files[0]);
    }
    console.log("formData---------", formData);
    const res = await fetch(`${baseUrl}profile`, {
      method: "PUT",
      headers: {
        authorization: parsedToken
      },
      body: formData
    });
    const data = await res.json();
    console.log("data--------", data);
  }

  const handleChange =
    (field: keyof UserProfile) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        setProfileData({ ...profileData, [field]: e.target.value });

  return (
    <>
      <div className="container-xxl flex-grow-1 container-p-y">
        <h4 className="fw-bold py-3 mb-4"><span className="text-muted fw-light">Account Settings /</span> Account</h4>

        <div className="row">
          <div className="col-md-12">
            <ul className="nav nav-pills flex-column flex-md-row mb-3">
              <li className="nav-item">
                <a className="nav-link active" href="javascript:void(0);"><i className="bx bx-user me-1"></i> Account</a>
              </li>
            </ul>
            <Form className="card mb-4">
              <h5 className="card-header">Profile Details</h5>
              {/* <!-- Account --> */}
              <div className="card-body">
                <div className="d-flex align-items-start align-items-sm-center gap-4">
                  <img
                    src={profileData.profile?.startsWith("blob:")
                      ? profileData.profile
                      : `${baseUrl}images/${profileData.profile}`}
                    alt="user-avatar"
                    className="d-block rounded"
                    height="100"
                    width="100"
                    id="uploadedAvatar"
                  />
                  <div className="button-wrapper">
                    {/* File input */}
                    <input
                      type="file"
                      id="profileUpload"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          // Preview image
                          setProfileData((prev) => ({
                            ...prev,
                            profile: URL.createObjectURL(file),
                          }));
                          setSelectedFile(file.name)
                        }
                      }}
                      style={{ display: "none" }}
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary mb-4"
                      onClick={() => document.getElementById("profileUpload")?.click()}
                    >
                      <span>Change Image</span>
                    </button>

                    <p className="text-muted mb-0">
                      User Name:- <span className="m-2">{profileData.name}</span> | Role:-
                      <span className="m-2">{profileData.role}</span>
                    </p>
                  </div>
                </div>
              </div>
              <hr className="my-0" />
              <div className="card-body">
                <div className="row">
                  <div className="mb-3 col-md-6">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input
                      className="form-control"
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Name"
                      value={profileData.name}
                      onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  <div className="mb-3 col-md-6">
                    <label htmlFor="email" className="form-label">E-mail</label>
                    <input
                      className="form-control"
                      type="text"
                      id="email"
                      name="email"
                      placeholder="Email"
                      value={profileData.email}
                      onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}

                    />
                  </div>
                  <div className="mb-3 col-md-6">
                    <label className="form-label" htmlFor="phoneNumber">Phone Number</label>
                    <div className="input-group input-group-merge">
                      <input
                        type="text"
                        id="phoneNumber"
                        className="form-control"
                        placeholder="+91"
                        value={profileData.phone}
                        onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="mb-3 col-md-6">
                    <label htmlFor="city" className="form-label">City</label>
                    <input
                      className="form-control"
                      type="text"
                      id="city"
                      name="city"
                      placeholder="California"
                      value={profileData.city}
                      onChange={(e) => setProfileData(prev => ({ ...prev, city: e.target.value }))}
                    />
                  </div>
                  <div className="mb-3 col-md-6">
                    <label htmlFor="state" className="form-label">
                      State
                    </label>
                    <select
                      id="state"
                      name="state"
                      className="form-select"
                      value={profileData.state}
                      onChange={handleChange("state")}>
                      <option value="">Select</option>
                      {INDIAN_STATES.map((state) => (
                        <option key={state} value={state}>
                          {state}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3 col-md-6">
                    <label htmlFor="DOB" className="form-label">DOB</label>
                    <input
                      type="date"
                      id="DOB"
                      name="DOB"
                      className="form-control"
                      value={formatDateToInput(profileData.DOB)}
                      onChange={(e) => setProfileData(prev => ({ ...prev, DOB: e.target.value }))}
                    />
                  </div>
                  <div className="mb-3 col-md-6 ">
                    <label htmlFor="gender" className="form-label">Gender</label>
                    <div className="form-check ">
                      <label className="form-check-label" htmlFor="defaultRadio1"> Male </label>
                      <input
                        name="default-radio-1"
                        className="form-check-input"
                        type="radio"
                        id="defaultRadio1"
                        value="male"
                        checked={profileData.gender === "male"}
                        onChange={(e) => setProfileData(prev => ({ ...prev, gender: e.target.value }))}
                      />
                    </div>
                    <div className="form-check">
                      <label className="form-check-label" htmlFor="defaultRadio2"> Female </label>
                      <input
                        name="default-radio-1"
                        className="form-check-input"
                        type="radio"
                        value="female"
                        id="defaultRadio2"
                        checked={profileData.gender === "female"}
                        onChange={(e) => setProfileData(prev => ({ ...prev, gender: e.target.value }))}
                      />
                    </div>
                    <div className="form-check">
                      <label className="form-check-label" htmlFor="defaultRadio2"> Non-binary </label>
                      <input
                        name="default-radio-1"
                        className="form-check-input"
                        type="radio"
                        value="non-binary"
                        id="defaultRadio2"
                        checked={profileData.gender === "non-binary"}
                        onChange={(e) => setProfileData(prev => ({ ...prev, gender: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-2">
                  <button type="submit" onClick={handleProfileData} className="btn btn-primary me-2">Save changes</button>
                  <button type="reset" className="btn btn-outline-secondary">Cancel</button>
                </div>
              </div>
              {/* <!-- /Account --> */}
            </Form>

          </div>
        </div>
      </div>
    </>
  )
}

export default Profile