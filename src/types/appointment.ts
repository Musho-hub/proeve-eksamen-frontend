export type AppointmentPayload = {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  notes?: string;
  treatment: string;
};

export type AppointmentTreatmentRef = {
  _id: string;
  title: string;
};

export type AppointmentAdmin = {
  _id: string;
  name: string;
  email: string;
  treatment: AppointmentTreatmentRef;
  dateandtime: string;
  notes?: string;
  __v?: number;
};

export type AppointmentAdminList = AppointmentAdmin[];