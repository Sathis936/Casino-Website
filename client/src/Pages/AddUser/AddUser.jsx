import React, { useMemo, useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import axios from "axios"; // ✅ Import Axios
import "./AddUser.css";

const emailRe = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
const phoneRe = /^[6-9]\d{9}$/;
const pwdRe = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/;

const getAge = (iso) => {
  if (!iso) return 0;
  const now = new Date();
  const dob = new Date(iso);
  let age = now.getFullYear() - dob.getFullYear();
  const m = now.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) age--;
  return age;
};

export default function AddUserModal({ open, onClose }) {
  const [values, setValues] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    dob: "",
  });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [showPwd, setShowPwd] = useState(false);

  const maxDob = useMemo(() => {
    const d = new Date();
    d.setFullYear(d.getFullYear() - 18);
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${mm}-${dd}`;
  }, []);

  const validateOne = (name, val) => {
    switch (name) {
      case "fullName":
        if (!val.trim()) return "Full name is required.";
        if (val.trim().length < 2) return "Please enter a valid name.";
        return "";
      case "email":
        if (!val) return "Email is required.";
        if (!emailRe.test(val)) return "Enter a valid email address.";
        return "";
      case "password":
        if (!val) return "Password is required.";
        if (!pwdRe.test(val))
          return "Min 8 chars incl. upper, lower, number & symbol.";
        return "";
      case "phone":
        if (!val) return "Mobile number is required.";
        if (!phoneRe.test(val))
          return "Enter a valid 10-digit Indian mobile number.";
        return "";
      case "dob":
        if (!val) return "Date of birth is required.";
        if (getAge(val) < 18) return "You must be at least 18 years old.";
        return "";
      default:
        return "";
    }
  };

  const setField = (name, val) => {
    setValues((prev) => ({ ...prev, [name]: val }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateOne(name, val) }));
    }
  };

  const validateAll = () => {
    const next = Object.keys(values).reduce((acc, key) => {
      const msg = validateOne(key, values[key]);
      if (msg) acc[key] = msg;
      return acc;
    }, {});
    setErrors(next);
    return next;
  };

  const onBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateOne(name, values[name]) }));
  };

  // ✅ Declare onSubmit as async
  const onSubmit = async (e) => {
    e.preventDefault();

    setTouched({
      fullName: true,
      email: true,
      password: true,
      phone: true,
      dob: true,
    });

    const errs = validateAll();
    if (Object.keys(errs).length === 0) {
      try {
        const response = await axios.post("http://localhost:4000/api/users", {
          fullName: values.fullName,
          email: values.email,
          password: values.password,
          phone: values.phone,
          dob: values.dob,
        });

        alert(response.data.message || "User created successfully!");
        onClose?.();
        setValues({
          fullName: "",
          email: "",
          password: "",
          phone: "",
          dob: "",
        });
      } catch (err) {
        console.error(err);
        alert(err.response?.data?.message || "Server error. Try again later.");
      }
    }
  };

  if (!open) return null;

  return (
    <>
      <div className="au-backdrop" onClick={onClose} />
      <div className="au-modal" role="dialog" aria-modal="true" aria-labelledby="au-title">
        <div className="au-head">
          <button type="button" className="au-back" onClick={onClose} aria-label="Back">
            ← Back
          </button>
          <h3 id="au-title" className="au-title">Add User</h3>
          <span className="au-spacer" />
        </div>

        <form className="au-body" noValidate onSubmit={onSubmit}>
          {/* Full name */}
          <div className="mb-3">
            <label htmlFor="fullName" className="form-label">Full name</label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              className={`form-control ${touched.fullName && errors.fullName ? "is-invalid" : ""}`}
              placeholder="e.g., Rakesh R"
              value={values.fullName}
              onChange={(e) => setField("fullName", e.target.value)}
              onBlur={onBlur}
              autoComplete="name"
            />
            {touched.fullName && errors.fullName && (
              <div className="invalid-feedback">{errors.fullName}</div>
            )}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              className={`form-control ${touched.email && errors.email ? "is-invalid" : ""}`}
              placeholder="you@example.com"
              value={values.email}
              onChange={(e) => setField("email", e.target.value)}
              onBlur={onBlur}
              autoComplete="email"
            />
            {touched.email && errors.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>

          {/* Password with show/hide */}
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <div className="au-pw">
              <input
                id="password"
                name="password"
                type={showPwd ? "text" : "password"}
                className={`form-control ${touched.password && errors.password ? "is-invalid" : ""}`}
                placeholder="Min 8 chars incl. aA1!"
                value={values.password}
                onChange={(e) => setField("password", e.target.value)}
                onBlur={onBlur}
                autoComplete="new-password"
              />
              <button
                type="button"
                className="au-eye"
                onClick={() => setShowPwd((s) => !s)}
                aria-label={showPwd ? "Hide password" : "Show password"}
              >
                {showPwd ? <FiEyeOff /> : <FiEye />}
              </button>
              {touched.password && errors.password && (
                <div className="invalid-feedback d-block">{errors.password}</div>
              )}
            </div>
          </div>

          {/* Mobile */}
          <div className="mb-3">
            <label htmlFor="phone" className="form-label">Mobile number</label>
            <input
              id="phone"
              name="phone"
              inputMode="numeric"
              maxLength={10}
              className={`form-control ${touched.phone && errors.phone ? "is-invalid" : ""}`}
              placeholder="10-digit mobile (India)"
              value={values.phone}
              onChange={(e) => {
                const onlyDigits = e.target.value.replace(/\D/g, "").slice(0, 10);
                setField("phone", onlyDigits);
              }}
              onBlur={onBlur}
              autoComplete="tel-national"
            />
            {touched.phone && errors.phone && (
              <div className="invalid-feedback">{errors.phone}</div>
            )}
          </div>

          {/* DOB */}
          <div className="mb-3">
            <label htmlFor="dob" className="form-label">Date of birth</label>
            <input
              id="dob"
              name="dob"
              type="date"
              className={`form-control ${touched.dob && errors.dob ? "is-invalid" : ""}`}
              value={values.dob}
              onChange={(e) => setField("dob", e.target.value)}
              onBlur={onBlur}
              max={maxDob}
            />
            {touched.dob && errors.dob && (
              <div className="invalid-feedback">{errors.dob}</div>
            )}
            <div className="form-hint">You must be 18+ to register.</div>
          </div>

          <div className="au-actions">
            <button type="button" className="btn btn-outline-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-success fw-bold">
              Create User
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
