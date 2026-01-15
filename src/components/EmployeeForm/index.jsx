import React, { useEffect, useState } from "react";
import SlideModal from "../SlideModal";
import "./styles.css";
import { indianStates } from "../../data/indianStates";

const initialState = {
  id: "",
  name: "",
  gender: "",
  dob: "",
  state: "",
  active: true,
  image: "",
};

const EmployeeForm = ({ show, onClose, onSave, editData }) => {
  const [form, setForm] = useState(initialState);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editData) {
      setForm(editData);
      setPreview(editData.image);
    } else {
      setForm(initialState);
      setPreview("");
    }
  }, [editData]);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    setForm({ ...form, image: url });
  };

  const handleSubmit = () => {
    if (!form.name || !form.gender || !form.dob || !form.state) {
      setError("All fields are required");
      return;
    }
    setError("");
    onSave(form);
  };

  return (
    <SlideModal
      show={show}
      title={editData ? "Edit Employee" : "Add Employee"}
      onClose={onClose}
    >
      <input
        name="name"
        placeholder="Full Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <select
        value={form.gender}
        onChange={(e) => setForm({ ...form, gender: e.target.value })}
      >
        <option value="">Select Gender</option>
        <option>Male</option>
        <option>Female</option>
      </select>

      <input
        type="date"
        value={form.dob}
        onChange={(e) => setForm({ ...form, dob: e.target.value })}
      />

      <select
        value={form.state}
        onChange={(e) => setForm({ ...form, state: e.target.value })}
      >
        <option value="">Select State</option>
        {indianStates.map((state, index) => (
          <option key={index} value={state}>
            {state}
          </option>
        ))}
      </select>

      <label className="active-check">
        <input
          type="checkbox"
          className="checkbox"
          checked={form.active}
          onChange={() => setForm({ ...form, active: !form.active })}
        />
        Active
      </label>

      <input type="file" accept="image/*" onChange={handleImage} />

      {preview && <img src={preview} className="preview" />}

      {error && <p className="error">{error}</p>}

      <div className="modal-actions">
        <button className="save-btn" onClick={handleSubmit}>
          Save
        </button>
        <button className="cancel-btn" onClick={onClose}>
          Cancel
        </button>
      </div>
    </SlideModal>
  );
};

export default EmployeeForm;
