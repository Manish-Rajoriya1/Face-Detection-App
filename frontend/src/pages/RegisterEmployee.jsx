import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    FaUserPlus,
    FaSave,
    FaArrowLeft,
    FaCopy,
    FaKey,
    FaCheckCircle
} from "react-icons/fa";

import API from "../services/api";

function RegisterEmployee() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        employeeId: "",
        name: "",
        email: "",
        department: ""
    });

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");

    const [success, setSuccess] =
        useState("");

    const [credentials, setCredentials] =
        useState(null);

    const [copied, setCopied] =
        useState(false);


    /* ======================================================
       INPUT CHANGE
       ====================================================== */

    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;


        /* ================================================
           EMPLOYEE ID
           Only letters and numbers.
           Spaces and special characters are removed.
           ================================================ */

        if (name === "employeeId") {

            const cleanedValue =
                value
                    .toUpperCase()
                    .replace(/[^A-Z0-9]/g, "")
                    .slice(0, 30);


            setFormData((prev) => ({
                ...prev,
                employeeId: cleanedValue
            }));

            return;
        }


        /* ================================================
           EMPLOYEE NAME
           Only letters and spaces.
           ================================================ */

        if (name === "name") {

            const cleanedValue =
                value
                    .replace(/[^A-Za-z\s]/g, "")
                    .replace(/\s{2,}/g, " ")
                    .slice(0, 100);


            setFormData((prev) => ({
                ...prev,
                name: cleanedValue
            }));

            return;
        }


        /* ================================================
           EMAIL
           Spaces are not allowed.
           ================================================ */

        if (name === "email") {

            const cleanedValue =
                value
                    .replace(/\s/g, "")
                    .toLowerCase()
                    .slice(0, 254);


            setFormData((prev) => ({
                ...prev,
                email: cleanedValue
            }));

            return;
        }


        /* ================================================
           DEPARTMENT
           ================================================ */

        if (name === "department") {

            setFormData((prev) => ({
                ...prev,
                department: value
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

        const employeeId =
            formData.employeeId.trim();

        const name =
            formData.name.trim();

        const email =
            formData.email.trim().toLowerCase();

        const department =
            formData.department;


        /* Employee ID */

        if (!employeeId) {

            return "Please enter Employee ID.";

        }


        if (employeeId.length < 2) {

            return "Employee ID is too short.";

        }


        if (employeeId.length > 30) {

            return "Employee ID is too long.";

        }


        if (!/^[A-Z0-9]+$/.test(employeeId)) {

            return "Employee ID can contain only letters and numbers.";

        }


        /* Name */

        if (!name) {

            return "Please enter employee name.";

        }


        if (name.length < 2) {

            return "Employee name is too short.";

        }


        if (name.length > 100) {

            return "Employee name is too long.";

        }


        if (!/^[A-Za-z]+(?: [A-Za-z]+)*$/.test(name)) {

            return "Employee name can contain only letters and single spaces.";

        }


        /* Email */

        if (!email) {

            return "Please enter employee email.";

        }


        const emailRegex =
            /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;


        if (!emailRegex.test(email)) {

            return "Please enter a valid email address.";

        }


        if (email.length > 254) {

            return "Email address is too long.";

        }


        /* Department */

        const allowedDepartments = [
            "IT",
            "HR",
            "Finance",
            "Marketing",
            "Management",
            "Soft.",
            "Other"
        ];


        if (!allowedDepartments.includes(department)) {

            return "Please select a valid department.";

        }


        return "";

    };


    /* ======================================================
       CREATE EMPLOYEE
       ====================================================== */

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");
        setCredentials(null);


        const validationError =
            validateForm();


        if (validationError) {

            setError(validationError);
            setLoading(false);

            return;

        }


        try {

            const cleanData = {
                employeeId:
                    formData.employeeId
                        .trim()
                        .toUpperCase(),

                name:
                    formData.name
                        .trim()
                        .replace(/\s+/g, " "),

                email:
                    formData.email
                        .trim()
                        .toLowerCase(),

                department:
                    formData.department
            };


            const response =
                await API.post(
                    "/employees",
                    cleanData
                );


            setSuccess(
                "Employee and login account created successfully!"
            );


            setCredentials({
                employeeId:
                    response.data.employee.employeeId,

                name:
                    response.data.employee.name,

                email:
                    response.data.employee.email,

                temporaryPassword:
                    response.data.temporaryPassword
            });


            setFormData({
                employeeId: "",
                name: "",
                email: "",
                department: ""
            });

        } catch (err) {

            console.error(
                "Registration error:",
                err
            );

            setError(
                err.response?.data?.message ||
                "Employee registration failed."
            );

        } finally {

            setLoading(false);

        }

    };


    /* ======================================================
       COPY CREDENTIALS
       ====================================================== */

    const handleCopyCredentials = async () => {

        if (!credentials) return;


        const text = [
            "FaceAttend Employee Login Details",
            `Employee Name: ${credentials.name} `,
            `Employee ID: ${credentials.employeeId} `,
            `Email: ${credentials.email} `,
            `Temporary Password: ${credentials.temporaryPassword} `,
            "Please change your password after your first login."
        ].join("\n");


        try {

            await navigator.clipboard.writeText(
                text
            );


            setCopied(true);


            setTimeout(
                () => setCopied(false),
                2000
            );

        } catch {

            setError(
                "Unable to copy. Please copy the credentials manually."
            );

        }

    };


    return (

        <div className="register-page">

            <div className="page-heading">

                <div>

                    <h2>
                        Register Employee
                    </h2>

                    <p>
                        Create a new employee and
                        login account.
                    </p>

                </div>


                <button
                    className="refresh-btn"
                    onClick={() =>
                        navigate(
                            "/admin/employees"
                        )
                    }
                >

                    <FaArrowLeft />

                    Back to Employees

                </button>

            </div>


            <div className="register-card">

                <div className="register-card-heading">

                    <div className="register-icon">
                        <FaUserPlus />
                    </div>

                    <div>

                        <h4>
                            Employee Information
                        </h4>

                        <p>
                            Enter the employee
                            details below.
                        </p>

                    </div>

                </div>


                {error && (

                    <div className="form-alert error-alert">
                        {error}
                    </div>

                )}


                {success && (

                    <div className="form-alert success-alert">
                        {success}
                    </div>

                )}


                {credentials && (

                    <div className="employee-credentials">

                        <div className="credentials-heading">

                            <FaCheckCircle />

                            <div>

                                <h4>
                                    Employee Account Created!
                                </h4>

                                <p>
                                    Share these login
                                    details securely
                                    with the employee.
                                </p>

                            </div>

                        </div>


                        <div className="credential-row">

                            <span>
                                Employee Name
                            </span>

                            <strong>
                                {credentials.name}
                            </strong>

                        </div>


                        <div className="credential-row">

                            <span>
                                Employee ID
                            </span>

                            <strong>
                                {credentials.employeeId}
                            </strong>

                        </div>


                        <div className="credential-row">

                            <span>
                                Email
                            </span>

                            <strong>
                                {credentials.email}
                            </strong>

                        </div>


                        <div className="credential-row password-credential">

                            <span>
                                Temporary Password
                            </span>

                            <strong>
                                {
                                    credentials.temporaryPassword
                                }
                            </strong>

                        </div>


                        <p className="credentials-warning">

                            <FaKey />

                            This password is shown
                            only once. The employee
                            must change it after
                            first login.

                        </p>


                        <button
                            type="button"
                            className="copy-credentials-btn"
                            onClick={
                                handleCopyCredentials
                            }
                        >

                            <FaCopy />

                            {copied
                                ? "Copied Successfully"
                                : "Copy Login Details"
                            }

                        </button>


                        <button
                            type="button"
                            className="view-employees-btn"
                            onClick={() =>
                                navigate(
                                    "/admin/employees"
                                )
                            }
                        >

                            View Employees

                        </button>

                    </div>

                )}


                <form
                    onSubmit={handleSubmit}
                >

                    <div className="register-form-grid">


                        {/* Employee ID */}

                        <div className="form-group-custom">

                            <label>
                                Employee ID *
                            </label>

                            <input
                                type="text"
                                name="employeeId"
                                placeholder="Example: EMP003"
                                value={
                                    formData.employeeId
                                }
                                onChange={
                                    handleChange
                                }
                                maxLength={30}
                                autoComplete="off"
                                required
                            />

                        </div>


                        {/* Employee Name */}

                        <div className="form-group-custom">

                            <label>
                                Employee Name *
                            </label>

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter full name"
                                value={
                                    formData.name
                                }
                                onChange={
                                    handleChange
                                }
                                maxLength={100}
                                autoComplete="name"
                                required
                            />

                        </div>


                        {/* Email */}

                        <div className="form-group-custom">

                            <label>
                                Email Address *
                            </label>

                            <input
                                type="email"
                                name="email"
                                placeholder="employee@example.com"
                                value={
                                    formData.email
                                }
                                onChange={
                                    handleChange
                                }
                                maxLength={254}
                                autoComplete="email"
                                required
                            />

                        </div>


                        {/* Department */}

                        <div className="form-group-custom">

                            <label>
                                Department *
                            </label>

                            <select
                                name="department"
                                value={
                                    formData.department
                                }
                                onChange={
                                    handleChange
                                }
                                required
                            >

                                <option value="">
                                    Select Department
                                </option>

                                <option value="IT">
                                    IT
                                </option>

                                <option value="HR">
                                    HR
                                </option>

                                <option value="Finance">
                                    Finance
                                </option>

                                <option value="Marketing">
                                    Marketing
                                </option>

                                <option value="Management">
                                    Management
                                </option>

                                <option value="Soft.">
                                    Soft.
                                </option>

                                <option value="Other">
                                    Other
                                </option>

                            </select>

                        </div>

                    </div>


                    <div className="register-note">

                        <strong>
                            Note:
                        </strong>{" "}

                        A temporary login password
                        will be generated automatically.
                        Face registration will be
                        completed separately.

                    </div>


                    <div className="register-actions">

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={() =>
                                navigate(
                                    "/admin/employees"
                                )
                            }
                        >

                            Cancel

                        </button>


                        <button
                            type="submit"
                            className="save-btn"
                            disabled={loading}
                        >

                            <FaSave />

                            {loading
                                ? "Creating Account..."
                                : "Create Employee Account"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default RegisterEmployee;
