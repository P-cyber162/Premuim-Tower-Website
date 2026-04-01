export interface BookingFormData {
  fullName: string;
  phone: string;
  email: string;
  roomType: string;
  moveInDate: string;
  message?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface AdminBooking {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  roomType: string;
  moveInDate: string;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: string;
}
