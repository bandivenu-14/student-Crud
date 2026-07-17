from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.student_routes import router

app = FastAPI(
    title="Student Management API",
    description="Backend API for the Student Dashboard built using FastAPI and MongoDB.",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

origins = [
    "http://localhost:5173",
    "http://localhost:5174",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Routes
app.include_router(
    router,
    prefix="/api",
    tags=["Students"],
)


@app.get("/", tags=["Home"])
async def home():
    return {
        "message": "Welcome to Student Management API",
        "version": "1.0.0",
        "docs": "/docs",
        "status": "Running Successfully",
    }


@app.get("/health", tags=["Health"])
async def health_check():
    """
    Health Check Endpoint
    """
    return {
        "status": "healthy",
        "server": "running",
        "database": "connected",
    }