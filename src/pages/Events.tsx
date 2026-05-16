import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Clock, Star } from "lucide-react";

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  type: string;
  performer?: string;
}

export default function Events() {
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    // Simulated fetching schedule
    setEvents([
      {
        id: "1",
        title: "The Acoustic Sessions",
        date: new Date().toISOString(),
        time: "19:00",
        type: "Live Music",
        performer: "Clara Vance & The Windbreakers"
      },
      {
        id: "2",
        title: "Stand Up: Night Owls",
        date: new Date(Date.now() + 86400000).toISOString(),
        time: "21:00",
        type: "Comedy",
        performer: "Marcus Chen"
      },
      {
        id: "3",
        title: "Poetry Slam Open Mic",
        date: new Date(Date.now() + 86400000 * 2).toISOString(),
        time: "19:30",
        type: "Spoken Word"
      },
      {
        id: "4",
        title: "Jazz Quartet & Vinyl",
        date: new Date(Date.now() + 86400000 * 3).toISOString(),
        time: "20:00",
        type: "Live Music",
        performer: "The Blue Note Collective"
      }
    ]);
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-24 min-h-[calc(100vh-80px)]">
      <div className="text-center mb-16">
        <h1 className="font-black tracking-tighter text-5xl md:text-7xl mb-4 text-[#2D241E] uppercase">The Stage</h1>
        <p className="text-[#2D241E]/70 text-lg uppercase tracking-[0.3em] font-bold">Upcoming Performances</p>
      </div>

      <div className="space-y-6">
        {events.map((event) => {
          const eventDate = new Date(event.date);
          return (
            <div key={event.id} className="relative bg-[#F0ECE3] border border-[#2D241E]/10 p-6 hover:border-[#D9772B] transition-colors flex flex-col md:flex-row gap-6 items-start md:items-center">
              {/* Date Box */}
              <div className="flex-shrink-0 bg-[#FAF8F5] w-24 h-24 flex flex-col items-center justify-center border border-[#2D241E]/10 border-l-4 border-l-[#D9772B]">
                <span className="text-[#D9772B] text-xs uppercase font-black tracking-widest">{format(eventDate, "MMM")}</span>
                <span className="font-black text-4xl text-[#2D241E] leading-none my-1">{format(eventDate, "dd")}</span>
              </div>
              
              <div className="flex-grow">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2 py-1 bg-[#D9772B]/10 text-[#D9772B] text-[10px] uppercase font-black tracking-[0.2em] border border-[#D9772B]/30">
                    {event.type}
                  </span>
                  {event.performer && (
                    <span className="flex items-center gap-1 text-[10px] text-[#2D241E]/50 uppercase tracking-[0.2em] font-bold">
                      <Star size={12} className="text-[#D9772B]" /> {event.performer}
                    </span>
                  )}
                </div>
                <h3 className="text-2xl font-black uppercase text-[#2D241E] mb-2">{event.title}</h3>
                <div className="flex items-center justify-between mt-4 md:mt-0">
                  <div className="flex items-center gap-1 text-sm text-[#2D241E]/70 font-bold">
                     <Clock size={14} /> <span>{format(eventDate, "h:mm a")}</span>
                  </div>
                  <button className="md:hidden px-4 py-2 text-[10px] uppercase tracking-[0.2em] font-black text-[#D9772B] border border-[#D9772B] hover:bg-[#D9772B] hover:text-[#FAF8F5] transition-colors">
                     Book Table
                  </button>
                </div>
              </div>

               <div className="hidden md:block flex-shrink-0">
                  <button className="px-6 py-3 uppercase tracking-widest font-black text-[#D9772B] border border-[#D9772B] hover:bg-[#D9772B] hover:text-[#FAF8F5] transition-colors">
                     Book Table
                  </button>
               </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
