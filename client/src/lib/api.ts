import { z } from "zod";

export const appointmentSchema = z.object({
  id: z.string().optional(),
  clientName: z.string().min(2, "Name must be at least 2 characters"),
  date: z.date({ required_error: "Please select a date" }),
  time: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Time must be in HH:MM format"),
  service: z.string().min(1, "Please select a service"),
});

export type Appointment = z.infer<typeof appointmentSchema>;

// Mock In-Memory Database
let appointments: Appointment[] = [
  {
    id: "1",
    clientName: "Ana Petrović",
    date: new Date(new Date().setHours(10, 0, 0, 0)),
    time: "10:00",
    service: "Bridal Makeup"
  },
  {
    id: "2",
    clientName: "Marija Jovanović",
    date: new Date(new Date().setDate(new Date().getDate() + 1)),
    time: "14:30",
    service: "Evening Glam"
  }
];

// Mock API Calls
export const api = {
  getAppointments: async (): Promise<Appointment[]> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return [...appointments].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  },

  createAppointment: async (data: Appointment): Promise<Appointment> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Simple conflict detection
    const isTaken = appointments.some(app => {
      const appDate = new Date(app.date).toDateString();
      const newDate = new Date(data.date).toDateString();
      return appDate === newDate && app.time === data.time;
    });

    if (isTaken) {
      throw new Error("This time slot is already booked.");
    }

    const newAppointment = { ...data, id: Math.random().toString(36).substr(2, 9) };
    appointments.push(newAppointment);
    
    // Schedule notification logic (simulated backend trigger)
    scheduleNotification(newAppointment);
    
    return newAppointment;
  },

  deleteAppointment: async (id: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    appointments = appointments.filter(app => app.id !== id);
  }
};

const scheduleNotification = (appointment: Appointment) => {
  // Logic to calculate 10 mins before
  // In a real backend, this would use a job queue
  // Here we just log it as the prompt requested "logic in app.js" (or equivalent)
  console.log(`Notification scheduled for ${appointment.clientName} at ${appointment.time}`);
};
