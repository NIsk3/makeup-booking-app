import { AppointmentForm } from "@/components/appointment-form";
import { AppointmentList } from "@/components/appointment-list";
import bgImage from "@assets/generated_images/elegant_makeup_brushes_and_powder_texture_background.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      <main className="container mx-auto px-4 py-8 lg:py-12">
        
        {/* Header */}
        <header className="mb-12 text-center space-y-4 animate-in fade-in slide-in-from-top-4 duration-700">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground font-serif tracking-tight">
            Luxe<span className="text-primary">Glow</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional Makeup Artist Scheduling System
          </p>
        </header>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-5 lg:sticky lg:top-8 animate-in fade-in slide-in-from-left-4 duration-700 delay-150">
            <AppointmentForm />
          </div>

          {/* Right Column: List & Decoration */}
          <div className="lg:col-span-7 space-y-8 animate-in fade-in slide-in-from-right-4 duration-700 delay-300">
            
            {/* Visual Banner */}
            <div className="relative h-48 md:h-64 w-full rounded-xl overflow-hidden shadow-lg group">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
              <img 
                src={bgImage} 
                alt="Makeup Aesthetic" 
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-4 left-4 z-20 text-white">
                <p className="font-serif text-2xl italic">"Beauty begins the moment you decide to be yourself."</p>
                <p className="text-sm opacity-90 mt-1">— Coco Chanel</p>
              </div>
            </div>

            {/* List */}
            <AppointmentList />
          </div>

        </div>
      </main>
    </div>
  );
}
