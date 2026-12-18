from __future__ import annotations

import os
from contextlib import asynccontextmanager
from datetime import datetime, timezone

from fastapi import FastAPI, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware

from database import check_db_health, create_inquiry, init_db, list_inquiries
from schemas import (
    ContactInquiryCreate,
    ContactInquiryResponse,
    HealthResponse,
    InquiriesListResponse,
    InquiryRecord,
    ServiceItem,
    ServicesResponse,
)
from services_data import LUMIXATECH_SERVICES


@asynccontextmanager
async def lifespan(_: FastAPI):
    init_db()
    yield


app = FastAPI(
    title="LumixaTech API",
    description="Backend API for LumixaTech agency website inquiries and services.",
    version="1.0.0",
    lifespan=lifespan,
)

raw_origins = os.getenv(
    "ALLOWED_ORIGINS",
    "http://localhost:3000,http://127.0.0.1:3000,https://lumixatech.com,https://www.lumixatech.com",
)
allowed_origins = [origin.strip() for origin in raw_origins.split(",") if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/", tags=["Root"])
def read_root() -> dict[str, str]:
    return {
        "brand": "LumixaTech",
        "domain": "lumixatech.com",
        "docs": "/docs",
        "health": "/api/health",
    }


@app.get("/api/health", response_model=HealthResponse, tags=["System"])
def health_check() -> HealthResponse:
    db_ok = check_db_health()
    if not db_ok:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database connection failed",
        )
    return HealthResponse(
        status="ok",
        service="LumixaTech API",
        database="connected",
        timestamp=datetime.now(timezone.utc).isoformat(),
    )


@app.get("/api/services", response_model=ServicesResponse, tags=["Services"])
def get_services() -> ServicesResponse:
    items = [ServiceItem(**service) for service in LUMIXATECH_SERVICES]
    return ServicesResponse(
        brand="LumixaTech",
        count=len(items),
        services=items,
    )


@app.post(
    "/api/contact",
    response_model=ContactInquiryResponse,
    status_code=status.HTTP_201_CREATED,
    tags=["Inquiries"],
)
def submit_contact_inquiry(payload: ContactInquiryCreate) -> ContactInquiryResponse:
    saved = create_inquiry(
        name=payload.name,
        email=str(payload.email),
        phone=payload.phone,
        service=payload.service,
        message=payload.message,
        source=payload.source,
    )
    return ContactInquiryResponse(
        success=True,
        message=(
            f"Thank you, {payload.name}! Your inquiry for {payload.service} has been received. "
            "Our team will contact you shortly."
        ),
        inquiry=InquiryRecord(**saved),
    )


@app.get("/api/inquiries", response_model=InquiriesListResponse, tags=["Inquiries"])
def get_inquiries(limit: int = Query(default=100, ge=1, le=500)) -> InquiriesListResponse:
    rows = list_inquiries(limit=limit)
    inquiries = [InquiryRecord(**row) for row in rows]
    return InquiriesListResponse(count=len(inquiries), inquiries=inquiries)
