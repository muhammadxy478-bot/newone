from __future__ import annotations

from pydantic import BaseModel, EmailStr, Field, field_validator


class ServiceItem(BaseModel):
    id: str
    number: str
    slug: str
    title: str
    short_description: str
    highlights: list[str]
    icon: str


class ServicesResponse(BaseModel):
    brand: str
    count: int
    services: list[ServiceItem]


class ContactInquiryCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=120, description="Full name")
    email: EmailStr = Field(..., description="Valid email address")
    phone: str = Field(..., min_length=7, max_length=30, description="Phone or WhatsApp number")
    service: str = Field(..., min_length=2, max_length=120, description="Requested service")
    message: str = Field(..., min_length=10, max_length=4000, description="Project message")
    source: str = Field(default="contact_form", max_length=40)

    @field_validator("name", "phone", "service", "message", mode="before")
    @classmethod
    def strip_whitespace(cls, value: str) -> str:
        if isinstance(value, str):
            return value.strip()
        return value


class InquiryRecord(BaseModel):
    id: int
    name: str
    email: str
    phone: str
    service: str
    message: str
    source: str
    created_at: str


class ContactInquiryResponse(BaseModel):
    success: bool
    message: str
    inquiry: InquiryRecord


class InquiriesListResponse(BaseModel):
    count: int
    inquiries: list[InquiryRecord]


class HealthResponse(BaseModel):
    status: str
    service: str
    database: str
    timestamp: str
