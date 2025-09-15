import React, { useState } from "react";
import '../App.css'

function Twowaybind() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    linkedin: "",
    role: "",
    photo: ""
  });

  const [submittedData, setSubmittedData] = useState(formData);
  const change = (e) => {
    const { name, value, files } = e.target;
    if (name === "photo" && files.length > 0) {
      const reader = new FileReader();
      reader.onload = () => {
        setFormData((prev) => ({ ...prev, photo: reader.result }));
      };
      reader.readAsDataURL(files[0]);
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const sub = (e) => {
    e.preventDefault();
    setSubmittedData(formData); 
  };

  return (
    <div className="mainclass">
      <div className="class1">
        <h2 className="class2">Enter Your Details</h2>
        <form className="class3" onSubmit={sub}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={change}
            className="input"
          /> <br />
          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={change}
            className="input"
          /> <br />
          <input
            type="email"
            name="email"
            placeholder="Email ID"
            value={formData.email}
            onChange={change}
            className="input"
          /> <br />
          <input
            type="text"
            name="linkedin"
            placeholder="LinkedIn Profile"
            value={formData.linkedin}
            onChange={change}
            className="input"
          /> <br />
          <input
            type="text"
            name="role"
            placeholder="Role"
            value={formData.role}
            onChange={change}
            className="input"
          /> <br />
          <input
            type="file"
            name="photo"
            accept="image/*"
            onChange={change}
            className="input"
          /> <br />
          <button
            type="submit"
            className="class5">
            Submit
          </button>
        </form>
      </div>

      <div className="class6">
        <div className="class7">
          <div className="class8">
            {submittedData.photo ? (
              <img
                src={submittedData.photo}
                alt="Profile"
                className="class9"
              />
            ) : (
              <div className="class10">
                No Photo
              </div>
            )}
          </div>
          <h2 className="class11">{submittedData.name || "Your Name"}</h2>
          <p className="class12">{submittedData.role || "Your Role"}</p>
          <div className="class13">
            <p>{submittedData.phone || "Phone Number"}</p>
            <p>{submittedData.email || "Email ID"}</p>
            <p>{submittedData.linkedin || "Linked In"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Twowaybind;
