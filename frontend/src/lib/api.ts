import { FALLBACK_SERVICES, type ServiceItem } from "./data";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "http://localhost:8000";

export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  source?: string;
}

export interface InquiryRecord {
  id: number;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  source: string;
  created_at: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  inquiry: InquiryRecord;
}

export async function fetchServices(): Promise<ServiceItem[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/services`, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    if (!response.ok) {
      return FALLBACK_SERVICES;
    }

    const data = (await response.json()) as { services?: ServiceItem[] };
    if (Array.isArray(data.services) && data.services.length > 0) {
      return data.services;
    }
    return FALLBACK_SERVICES;
  } catch {
    return FALLBACK_SERVICES;
  }
}

export async function submitInquiry(
  payload: ContactPayload
): Promise<ContactResponse> {
  const response = await fetch(`${API_BASE_URL}/api/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    if (data && typeof data === "object" && "detail" in data) {
      const detail = (data as { detail: unknown }).detail;
      if (typeof detail === "string") {
        throw new Error(detail);
      }
      if (Array.isArray(detail) && detail.length > 0) {
        const first = detail[0] as { msg?: string; loc?: string[] };
        const field = first.loc?.[first.loc.length - 1];
        throw new Error(
          field && first.msg
            ? `Invalid ${field}: ${first.msg}`
            : first.msg || "Please check your form details and try again."
        );
      }
    }
    throw new Error("Unable to submit your inquiry right now. Please try again.");
  }

  return data as ContactResponse;
}
