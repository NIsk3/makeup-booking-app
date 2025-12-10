import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type Appointment } from "@/lib/api";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays, Clock, User, Loader2, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export function AppointmentList() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const { data: appointments, isLoading } = useQuery({
    queryKey: ["appointments"],
    queryFn: api.getAppointments,
  });

  const deleteMutation = useMutation({
    mutationFn: api.deleteAppointment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["appointments"] });
      toast({
        title: "Deleted",
        description: "Appointment has been removed.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete appointment.",
        variant: "destructive",
      });
    },
  });

  // Client-side notification logic simulation
  useEffect(() => {
    if (!appointments) return;

    const checkAppointments = () => {
      const now = new Date();
      appointments.forEach(app => {
        const [hours, minutes] = app.time.split(':');
        const appDate = new Date(app.date);
        appDate.setHours(parseInt(hours), parseInt(minutes));
        
        const diff = appDate.getTime() - now.getTime();
        const minutesUntil = diff / 1000 / 60;
        
        // 10 minutes before logic (approximate for demo)
        if (minutesUntil > 9 && minutesUntil < 11) {
           if ("Notification" in window && Notification.permission === "granted") {
             new Notification("Upcoming Appointment", {
               body: `${app.clientName} for ${app.service} starts in 10 minutes!`,
               icon: "/favicon.png"
             });
           } else {
             toast({
               title: "Upcoming Appointment",
               description: `${app.clientName} is in 10 minutes!`,
               variant: "default"
             });
           }
        }
      });
    };

    // Check every minute
    const interval = setInterval(checkAppointments, 60000);
    return () => clearInterval(interval);
  }, [appointments, toast]);

  if (isLoading) {
    return (
      <div className="flex justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <Card className="h-full border-none shadow-none bg-transparent">
      <CardHeader className="px-0 pt-0">
        <CardTitle className="text-2xl font-serif text-primary">Scheduled Sessions</CardTitle>
      </CardHeader>
      <CardContent className="px-0">
        <ScrollArea className="h-[600px] pr-4">
          <div className="space-y-4">
            {appointments?.length === 0 ? (
              <div className="text-center text-muted-foreground py-8">
                No appointments scheduled yet.
              </div>
            ) : (
              appointments?.map((app) => (
                <div
                  key={app.id}
                  className="group relative overflow-hidden rounded-lg bg-white p-4 shadow-sm transition-all hover:shadow-md border border-transparent hover:border-primary/20"
                >
                  <div className="absolute top-0 right-0 h-full w-1 bg-primary/20 transition-all group-hover:bg-primary" />
                  
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-primary" />
                      <span className="font-medium text-lg">{app.clientName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="bg-secondary text-secondary-foreground hover:bg-secondary/80">
                        {app.service}
                      </Badge>
                      
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Cancel Appointment?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This action cannot be undone. This will permanently delete the appointment for {app.clientName}.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction 
                              onClick={() => app.id && deleteMutation.mutate(app.id)}
                              className="bg-destructive hover:bg-destructive/90"
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground mt-3">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4" />
                      {format(new Date(app.date), "MMMM do, yyyy")}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {app.time}
                    </div>
                  </div>
                  
                  <div className="absolute -bottom-4 -right-4 h-16 w-16 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
