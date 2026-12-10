import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    FaUserShield,
    FaEye,
    FaEyeSlash,
    FaLock,
    FaEnvelope,
    FaCheckCircle,
    FaClock
} from "react-icons/fa";

import API from "../../services/api";
import "./AdminLogin.css";


/* ======================================================
   SECRET ADMIN PANEL PATH
   ====================================================== */

const ADMIN_PANEL_PATH = "/admin-portal-7x9k";


/* ======================================================
   FACE SCAN ILLUSTRATION
   ====================================================== */

function ScanIllustration() {

    return (

        <svg
            className="scan-illustration"
            viewBox="0 0 360 320"
            role="img"
            aria-label="Face being scanned for attendance"
        >

            {/* Background rings */}

            <circle
                cx="180"
                cy="160"
                r="150"
                className="ill-ring"
            />

            <circle
                cx="180"
                cy="160"
                r="112"
                className="ill-ring"
            />


            {/* Shoulders */}

            <path
                d="M92 292c0-48 38-78 88-78s88 30 88 78z"
                className="ill-body"
            />


            {/* Head */}

            <ellipse
                cx="180"
                cy="142"
                rx="54"
                ry="64"
                className="ill-head"
            />


            {/* Simple face features */}

            <circle
                cx="160"
                cy="136"
                r="4"
                className="ill-feature"
            />

            <circle
                cx="200"
                cy="136"
                r="4"
                className="ill-feature"
            />

            <path
                d="M165 168q15 12 30 0"
                className="ill-mouth"
                fill="none"
            />


            {/* Landmark dots */}

            <g className="ill-dots">

                <circle
                    cx="150"
                    cy="112"
                    r="2.5"
                />

                <circle
                    cx="180"
                    cy="104"
                    r="2.5"
                />

                <circle
                    cx="210"
                    cy="112"
                    r="2.5"
                />

                <circle
                    cx="140"
                    cy="150"
                    r="2.5"
                />

                <circle
                    cx="220"
                    cy="150"
                    r="2.5"
                />

                <circle
                    cx="180"
                    cy="152"
                    r="2.5"
                />

                <circle
                    cx="156"
                    cy="190"
                    r="2.5"
                />

                <circle
                    cx="204"
                    cy="190"
                    r="2.5"
                />

            </g>


            {/* Scan frame corners */}

            <g className="ill-corners">

                <path d="M104 92V70a8 8 0 0 1 8-8h22" />

                <path d="M256 92V70a8 8 0 0 0-8-8h-22" />

                <path d="M104 212v22a8 8 0 0 0 8 8h22" />

                <path d="M256 212v22a8 8 0 0 1-8 8h-22" />

            </g>


            {/* Moving scan line */}

            <rect
                x="108"
                y="62"
                width="144"
                height="3"
                rx="1.5"
                className="ill-scanline"
            />

        </svg>

    );

}


/* ======================================================
   ADMIN LOGIN
   ====================================================== */

function AdminLogin() {

    const navigate = useNavigate();


    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });


    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");


    /* ======================================================
       INPUT CHANGE
       ====================================================== */

    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;


        if (name === "email") {

            setFormData((prev) => ({
                ...prev,
                email: value
                    .replace(/\s/g, "")
                    .toLowerCase()
                    .slice(0, 254)
            }));

            return;
        }


        if (name === "password") {

            setFormData((prev) => ({
                ...prev,
                password: value.slice(0, 128)
            }));

            return;
        }


        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

    };


    /* ======================================================
       FORM VALIDATION
       ====================================================== */

    const validateForm = () => {

        const email =
            formData.email.trim().toLowerCase();

        const password =
            formData.password;


        if (!email) {

            return "Please enter your email address.";

        }


        if (email.length > 254) {

            return "Email address is too long.";

        }


        const emailRegex =
            /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;


        if (!emailRegex.test(email)) {

            return "Please enter a valid email address.";

        }


        if (!password) {

            return "Please enter your password.";

        }


        if (password.length < 6) {

            return "Password must be at least 6 characters.";

        }


        if (password.length > 128) {

            return "Password is too long.";

        }


        return "";

    };


    /* ======================================================
       ADMIN LOGIN
       ====================================================== */

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");


        const validationError =
            validateForm();


        if (validationError) {

            setError(validationError);

            return;

        }


        setLoading(true);


        try {

            const response = await API.post(
                "/auth/admin/login",
                {
                    email:
                        formData.email
                            .trim()
                            .toLowerCase(),

                    password:
                        formData.password
                }
            );


            const { token, user } =
                response.data;


            /* ==================================================
               BASIC RESPONSE VALIDATION
               ================================================== */

            if (!token || !user) {

                throw new Error(
                    "Invalid login response from server."
                );

            }


            /* ==================================================
               ADMIN ROLE VALIDATION
               ================================================== */

            if (user.role !== "admin") {

                throw new Error(
                    "You are not authorized to access the admin panel."
                );

            }


            /* ==================================================
               SAVE ADMIN AUTHENTICATION
               ================================================== */

            localStorage.setItem(
                "adminToken",
                token
            );

            localStorage.setItem(
                "adminUser",
                JSON.stringify(user)
            );


            /* ==================================================
               GO TO SECRET ADMIN DASHBOARD
               ================================================== */

            navigate(
                ADMIN_PANEL_PATH,
                {
                    replace: true
                }
            );

        } catch (err) {

            console.error(
                "Admin login error:",
                err
            );


            setError(
                err.response?.data?.message ||
                err.message ||
                "Login failed. Please try again."
            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="admin-login-page">

            <div className="admin-login-card">


                {/* ==================================================
                   LEFT SIDE
                   ================================================== */}

                <aside className="admin-login-visual">

                    <div className="visual-copy">

                        <h1>
                            Attendance, verified by face.
                        </h1>

                        <p>
                            Track check-ins, manage employees and view
                            reports from one place.
                        </p>

                    </div>


                    <div className="visual-stage">

                        <ScanIllustration />


                        <div className="visual-chip chip-match">

                            <FaCheckCircle />

                            <span>
                                Identity matched
                            </span>

                        </div>


                        <div className="visual-chip chip-time">

                            <FaClock />

                            <span>
                                Check-in 09:02 AM
                            </span>

                        </div>

                    </div>

                </aside>


                {/* ==================================================
                   RIGHT SIDE LOGIN FORM
                   ================================================== */}

                <section className="admin-login-panel">


                    {/* Logo */}

                    <div className="admin-login-logo">

                        <FaUserShield />

                    </div>


                    {/* Heading */}

                    <div className="admin-login-heading">

                        <h2>
                            Admin Login
                        </h2>

                        <p>
                            Face Attendance Management System
                        </p>

                    </div>


                    {/* Error */}

                    {error && (

                        <div className="admin-login-error">

                            {error}

                        </div>

                    )}


                    {/* Login Form */}

                    <form onSubmit={handleSubmit}>


                        {/* Email */}

                        <div className="admin-form-group">

                            <label>
                                Email Address
                            </label>


                            <div className="admin-input-wrapper">

                                <FaEnvelope />


                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter admin email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    autoComplete="username"
                                    maxLength={254}
                                    required
                                />

                            </div>

                        </div>


                        {/* Password */}

                        <div className="admin-form-group">

                            <label>
                                Password
                            </label>


                            <div className="admin-input-wrapper">

                                <FaLock />


                                <input
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    autoComplete="current-password"
                                    maxLength={128}
                                    required
                                />


                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowPassword(
                                            !showPassword
                                        )
                                    }
                                    aria-label={
                                        showPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                >

                                    {showPassword
                                        ? <FaEyeSlash />
                                        : <FaEye />
                                    }

                                </button>

                            </div>

                        </div>


                        {/* Login Button */}

                        <button
                            type="submit"
                            className="admin-login-button"
                            disabled={loading}
                        >

                            {loading
                                ? "Signing In..."
                                : "Sign In"
                            }

                        </button>


                    </form>


                    {/* Footer */}

                    <div className="admin-login-footer">

                        <span>
                            Secure Admin Access
                        </span>

                        <span>
                            © 2026 Face Attendance App
                        </span>

                    </div>


                </section>

            </div>

        </div>

    );

}


export default AdminLogin;
