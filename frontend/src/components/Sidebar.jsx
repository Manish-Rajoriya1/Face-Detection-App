import { NavLink } from "react-router-dom";

import {
    FaThLarge,
    FaUsers,
    FaCalendarCheck,
    FaUserPlus,
    FaCamera,
    FaFingerprint,
    FaUserCog,
    FaClock,
    FaUmbrellaBeach,
    FaBullhorn
} from "react-icons/fa";

const ADMIN_PANEL_PATH = "/admin-portal-7x9k";

function Sidebar({ onCloseMobile }) {

    const handleLinkClick = () => {
        if (onCloseMobile) {
            onCloseMobile();
        }
    };

    return (
        <aside className="sidebar">

            {/* =================================================
                        BRAND
                ================================================= */}

            <div className="brand">

                <div className="brand-left">

                    <div className="brand-icon">
                        <FaFingerprint />
                    </div>

                    <div>
                        <h5>FaceAttend</h5>
                        <span>Attendance System</span>
                    </div>

                </div>

            </div>


            {/* =================================================
                        MAIN MENU
                ================================================= */}

            <p className="menu-heading">
                MAIN MENU
            </p>

            <nav className="sidebar-menu">

                {/* DASHBOARD */}

                <NavLink
                    to={ADMIN_PANEL_PATH}
                    end
                    onClick={handleLinkClick}
                    className={({ isActive }) =>
                        isActive
                            ? "menu-link active"
                            : "menu-link"
                    }
                >
                    <FaThLarge />

                    <span>
                        Dashboard
                    </span>
                </NavLink>


                {/* EMPLOYEES */}

                <NavLink
                    to={`${ADMIN_PANEL_PATH}/employees`}
                    onClick={handleLinkClick}
                    className={({ isActive }) =>
                        isActive
                            ? "menu-link active"
                            : "menu-link"
                    }
                >
                    <FaUsers />

                    <span>
                        Employees
                    </span>
                </NavLink>


                {/* REGISTER EMPLOYEE */}

                <NavLink
                    to={`${ADMIN_PANEL_PATH}/register-employee`}
                    onClick={handleLinkClick}
                    className={({ isActive }) =>
                        isActive
                            ? "menu-link active"
                            : "menu-link"
                    }
                >
                    <FaUserPlus />

                    <span>
                        Register Employee
                    </span>
                </NavLink>


                {/* ATTENDANCE */}

                <NavLink
                    to={`${ADMIN_PANEL_PATH}/attendance`}
                    onClick={handleLinkClick}
                    className={({ isActive }) =>
                        isActive
                            ? "menu-link active"
                            : "menu-link"
                    }
                >
                    <FaCalendarCheck />

                    <span>
                        Attendance
                    </span>
                </NavLink>


                {/* ATTENDANCE SETTINGS */}

                <NavLink
                    to={`${ADMIN_PANEL_PATH}/attendance-settings`}
                    onClick={handleLinkClick}
                    className={({ isActive }) =>
                        isActive
                            ? "menu-link active"
                            : "menu-link"
                    }
                >
                    <FaClock />

                    <span>
                        Attendance Settings
                    </span>
                </NavLink>


                {/* LEAVE REQUESTS */}

                <NavLink
                    to={`${ADMIN_PANEL_PATH}/leave-requests`}
                    onClick={handleLinkClick}
                    className={({ isActive }) =>
                        isActive
                            ? "menu-link active"
                            : "menu-link"
                    }
                >
                    <FaUmbrellaBeach />

                    <span>
                        Leave Requests
                    </span>
                </NavLink>


                {/* ANNOUNCEMENTS */}

                <NavLink
                    to={`${ADMIN_PANEL_PATH}/announcements`}
                    onClick={handleLinkClick}
                    className={({ isActive }) =>
                        isActive
                            ? "menu-link active"
                            : "menu-link"
                    }
                >
                    <FaBullhorn />

                    <span>
                        Announcements
                    </span>
                </NavLink>

            </nav>


            {/* =================================================
                        ACCOUNT
                ================================================= */}

            <p className="menu-heading settings-heading">
                ACCOUNT
            </p>

            <nav className="sidebar-menu">

                {/* PROFILE SETTINGS */}

                <NavLink
                    to={`${ADMIN_PANEL_PATH}/admin-profile`}
                    onClick={handleLinkClick}
                    className={({ isActive }) =>
                        isActive
                            ? "menu-link active"
                            : "menu-link"
                    }
                >
                    <FaUserCog />

                    <span>
                        Profile Settings
                    </span>
                </NavLink>

            </nav>


            {/* =================================================
                        SIDEBAR BOTTOM
                ================================================= */}

            <div className="sidebar-bottom">

                <div className="camera-status">

                    <FaCamera />

                    <div>

                        <strong>
                            Face Recognition
                        </strong>

                        <span>
                            Local AI System
                        </span>

                    </div>

                </div>

            </div>

        </aside>
    );
}

export default Sidebar;