import base64
import cv2
import numpy as np
import requests
import os

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from deepface import DeepFace
from recognize_face import recognize_frame


# =========================================================
# FASTAPI APP
# =========================================================

app = FastAPI(
    title="Face Attendance AI Service"
)


# =========================================================
# BACKEND URL
# =========================================================

BACKEND_URL = os.getenv(
    "BACKEND_URL",
    "http://localhost:5000/api"
)


# =========================================================
# CORS CONFIGURATION
# =========================================================

app.add_middleware(
    CORSMiddleware,

    allow_origins=[
        # Local frontend
        "http://localhost:5173",

        # Live Netlify frontend
        "https://aifaceattendancemachine.netlify.app",
    ],

    allow_credentials=True,

    allow_methods=[
        "*"
    ],

    allow_headers=[
        "*"
    ],

    expose_headers=[
        "*"
    ],
)


# =========================================================
# FACE REGISTRATION REQUEST
# =========================================================

class FaceRegistrationRequest(BaseModel):
    employeeId: str
    images: list[str]


# =========================================================
# FACE RECOGNITION REQUEST
# =========================================================

class RecognitionRequest(BaseModel):
    image: str


# =========================================================
# HOME
# =========================================================

@app.get("/")
def home():

    return {
        "message": "Face AI Service is running",
        "status": "success"
    }


# =========================================================
# HEALTH CHECK
# =========================================================

@app.get("/health")
def health():

    return {
        "status": "healthy"
    }


# =========================================================
# FACE REGISTRATION
# =========================================================

@app.post("/register-face")
def register_face(data: FaceRegistrationRequest):

    # -----------------------------------------------------
    # Check number of images
    # -----------------------------------------------------

    if len(data.images) != 15:

        raise HTTPException(
            status_code=400,
            detail="Exactly 15 samples are required."
        )

    # -----------------------------------------------------
    # Get employees from backend
    # -----------------------------------------------------

    try:

        response = requests.get(
            f"{BACKEND_URL}/employees",
            timeout=15
        )

        response.raise_for_status()

        employees = response.json()

    except requests.RequestException as error:

        raise HTTPException(
            status_code=503,
            detail=f"Backend connection failed: {error}"
        )

    # -----------------------------------------------------
    # Find employee
    # -----------------------------------------------------

    employee = next(
        (
            item
            for item in employees
            if item.get("employeeId") == data.employeeId
        ),
        None
    )

    if not employee:

        raise HTTPException(
            status_code=404,
            detail="Employee not found."
        )

    # -----------------------------------------------------
    # Generate face embeddings
    # -----------------------------------------------------

    embeddings = []

    failed_samples = []

    for index, image_data in enumerate(data.images):

        try:

            # Remove Base64 prefix
            if "," in image_data:

                image_data = image_data.split(
                    ",",
                    1
                )[1]

            # Decode Base64
            image_bytes = base64.b64decode(
                image_data
            )

            # Convert bytes to NumPy array
            image_array = np.frombuffer(
                image_bytes,
                dtype=np.uint8
            )

            # Decode image
            frame = cv2.imdecode(
                image_array,
                cv2.IMREAD_COLOR
            )

            if frame is None:

                raise ValueError(
                    "Invalid image"
                )

            # -------------------------------------------------
            # DeepFace Face Embedding
            # -------------------------------------------------

            representations = DeepFace.represent(
                img_path=frame,
                model_name="Facenet512",
                detector_backend="opencv",
                enforce_detection=True,
                align=True
            )

            # Exactly one face required
            if len(representations) != 1:

                raise ValueError(
                    "Exactly one face is required"
                )

            # Get embedding
            embedding = representations[0]["embedding"]

            # Check embedding size
            if len(embedding) != 512:

                raise ValueError(
                    "Invalid embedding dimensions"
                )

            embeddings.append(
                embedding
            )

        except Exception as error:

            failed_samples.append(
                {
                    "sample": index + 1,
                    "reason": str(error)
                }
            )

            print(
                f"Sample {index + 1} skipped: {error}"
            )

    # -----------------------------------------------------
    # Minimum valid samples
    # -----------------------------------------------------

    if len(embeddings) < 10:

        raise HTTPException(
            status_code=400,
            detail={
                "message": "Not enough valid face samples.",
                "validSamples": len(embeddings),
                "failedSamples": failed_samples
            }
        )

    # -----------------------------------------------------
    # Save embeddings to backend
    # -----------------------------------------------------

    try:

        save_response = requests.put(
            f"{BACKEND_URL}/employees/{employee['_id']}",

            json={
                "faceEncodings": embeddings
            },

            timeout=60
        )

        save_response.raise_for_status()

    except requests.RequestException as error:

        raise HTTPException(
            status_code=500,
            detail=f"Could not save face data: {error}"
        )

    # -----------------------------------------------------
    # Success response
    # -----------------------------------------------------

    return {

        "status": "success",

        "message": "Face registered successfully",

        "employeeId": data.employeeId,

        "samples": len(embeddings),

        "failedSamples": failed_samples,

        "embeddingDimensions": 512
    }


# =========================================================
# LIVE FACE RECOGNITION
# =========================================================

@app.post("/recognize")
def recognize(data: RecognitionRequest):

    try:

        # -------------------------------------------------
        # Get Base64 image
        # -------------------------------------------------

        image_data = data.image

        # Remove Base64 prefix
        if "," in image_data:

            image_data = image_data.split(
                ",",
                1
            )[1]

        # -------------------------------------------------
        # Decode Base64
        # -------------------------------------------------

        image_bytes = base64.b64decode(
            image_data
        )

        # Convert to NumPy array
        image_array = np.frombuffer(
            image_bytes,
            dtype=np.uint8
        )

        # Decode image
        frame = cv2.imdecode(
            image_array,
            cv2.IMREAD_COLOR
        )

        if frame is None:

            raise HTTPException(
                status_code=400,
                detail="Invalid camera image."
            )

        # -------------------------------------------------
        # Face Recognition
        # -------------------------------------------------

        result = recognize_frame(
            frame
        )

        # -------------------------------------------------
        # Return result
        # -------------------------------------------------

        return result

    except HTTPException:

        raise

    except Exception as error:

        print(
            "Recognition Error:",
            error
        )

        raise HTTPException(
            status_code=500,
            detail=str(error)
        )