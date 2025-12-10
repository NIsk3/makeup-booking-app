import { z } from "zod";

export const appointmentSchema = z.object({
  id: z.string().optional(),
  clientName: z.string().min(2, "Name must be at least 2 characters"),
  date: z.date({ required_error: "Please select a date" }),
  time: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Time must be in HH:MM format"),
  service: z.string().min(1, "Please select a service"),
});

export type Appointment = z.infer<typeof appointmentSchema>;

export const api = {
  getAppointments: async (): Promise<Appointment[]> => {
    const response = await fetch("/api/appointments");
    if (!response.ok) {
      throw new Error("Failed to fetch appointments");
    }
    const data = await response.json();
    return data.map((app: any) => ({
      ...app,
      date: new Date(app.date),
    }));
  },

  createAppointment: async (data: Appointment): Promise<Appointment> => {
    const response = await fetch("/api/appointments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...data,
        date: data.date.toISOString(),
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to create appointment");
    }

    const result = await response.json();
    return {
      ...result,
      date: new Date(result.date),
    };
  },

  deleteAppointment: async (id: string): Promise<void> => {
    const response = await fetch(`/api/appointments/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete appointment");
    }
  },
};
