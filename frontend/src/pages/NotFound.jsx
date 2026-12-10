import { useNavigate } from "react-router-dom";
import { FaExclamationTriangle, FaHome, FaArrowLeft } from "react-icons/fa";
import "./NotFound.css";

function NotFound() {
    const navigate = useNavigate();

    const handleGoHome = () => {
        navigate("/");
    };

    const handleGoBack = () => {
        window.history.back();
    };

    return (
        <div className="not-found-page">
            <div className="not-found-card">

                <div className="not-found-icon">
                    <FaExclamationTriangle />
                </div>

                <div className="not-found-number">
                    404
                </div>

                <h1>
                    Page Not Found
                </h1>

                <p>
                    Sorry, the page you are looking for
                    doesn't exist or may have been moved.
                </p>

                <div className="not-found-actions">

                    <button
                        type="button"
                        className="not-found-home-btn"
                        onClick={handleGoHome}
                    >
                        <FaHome />
                        Go to Home
                    </button>

                    <button
                        type="button"
                        className="not-found-back-btn"
                        onClick={handleGoBack}
                    >
                        <FaArrowLeft />
                        Go Back
                    </button>

                </div>

            </div>
        </div>
    );
}

export default NotFound;