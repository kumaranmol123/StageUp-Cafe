import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row overflow-hidden w-full max-w-[1440px] mx-auto min-h-[calc(100vh-80px)] border-b border-[#2D241E]/10">
        {/* Left Content */}
        <div className="w-full md:w-[60%] p-8 md:p-12 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#2D241E]/10">
          <div>
            <h1 className="text-[15vw] md:text-[110px] sm:text-[80px] leading-[0.85] font-black uppercase tracking-tighter text-[#2D241E]">
              COFFEE<br/>
              <span className="text-[#D9772B]">FOOD</span><br/>
              MUSIC<br/>
              TALENT
            </h1>
            <div className="mt-8 max-w-md">
              <p className="text-lg md:text-xl leading-relaxed text-[#2D241E]/70 italic font-serif">
                A stage for every soul, a roast for every mood. Join us where the aroma of fresh beans meets the rhythm of the city.
              </p>
            </div>
          </div>

          {/* Live Now Display */}
          <div className="bg-[#F0ECE3] p-6 md:p-8 border-l-4 border-[#D9772B] flex flex-col sm:flex-row sm:items-center justify-between mt-12 md:mt-0 gap-4 sm:gap-0">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-red-500">Live on Stage</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black uppercase text-[#2D241E]">The Acoustic Sessions</h2>
              <p className="text-sm text-[#2D241E]/60 font-bold uppercase tracking-wider">Ft. Clara Vance & The Windbreakers</p>
            </div>
            <div className="sm:text-right">
              <div className="text-sm font-bold uppercase tracking-widest text-[#2D241E]/60">Ending At</div>
              <div className="text-2xl font-black text-[#D9772B]">9:30 PM</div>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="w-full md:w-[40%] flex flex-col">
          <div className="p-8 md:p-12 flex-1">
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] mb-8 text-[#D9772B]">Upcoming Acts</h3>
            <div className="space-y-6">
              <div className="flex justify-between items-start border-b border-[#2D241E]/10 pb-4">
                <div>
                  <p className="text-sm font-bold text-[#D9772B]">FRI 21.00</p>
                  <h4 className="text-xl font-black uppercase text-[#2D241E]">Stand Up: Night Owls</h4>
                  <p className="text-xs text-[#2D241E]/50 font-bold uppercase tracking-wider mt-1">Host: Marcus Chen</p>
                </div>
                <Link to="/events" className="text-[10px] uppercase font-black tracking-widest border border-[#2D241E]/20 text-[#2D241E] px-3 py-1 hover:bg-[#2D241E]/5 transition-colors">Waitlist</Link>
              </div>
              <div className="flex justify-between items-start border-b border-[#2D241E]/10 pb-4">
                <div>
                  <p className="text-sm font-bold text-[#D9772B]">SAT 19.30</p>
                  <h4 className="text-xl font-black uppercase text-[#2D241E]">Poetry Slam Open Mic</h4>
                  <p className="text-xs text-[#2D241E]/50 font-bold uppercase tracking-wider mt-1">Open Registration</p>
                </div>
                <Link to="/perform" className="text-[10px] uppercase font-black tracking-widest border border-[#D9772B] text-[#D9772B] px-3 py-1 hover:bg-[#D9772B] hover:text-[#FAF8F5] transition-colors">Sign Up</Link>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-bold text-[#D9772B]">SUN 20.00</p>
                  <h4 className="text-xl font-black uppercase text-[#2D241E]">Jazz Quartet & Vinyl</h4>
                  <p className="text-xs text-[#2D241E]/50 font-bold uppercase tracking-wider mt-1">The Blue Note Collective</p>
                </div>
                <Link to="/events" className="text-[10px] uppercase font-black tracking-widest border border-[#2D241E]/20 text-[#2D241E] px-3 py-1 hover:bg-[#2D241E]/5 transition-colors">Book</Link>
              </div>
            </div>
          </div>

          <div className="bg-[#D9772B] p-8 md:p-12 text-[#FAF8F5]">
            <h3 className="text-3xl md:text-4xl font-black uppercase leading-[0.9] mb-4">Grab Your<br/>Front Row Seat</h3>
            <p className="text-sm font-medium mb-6 leading-snug text-[#FAF8F5]/90">Limited tables available for night performances. Book now to ensure the best view of the stage.</p>
            <div className="flex space-x-2">
              <input type="text" placeholder="Guests" className="bg-[#FAF8F5]/10 border border-[#FAF8F5]/30 px-4 py-3 text-xs font-bold w-24 md:w-32 placeholder-[#FAF8F5]/60 text-[#FAF8F5] outline-none" />
              <Link to="/events" className="flex-1 bg-[#2D241E] text-[#FAF8F5] text-xs font-black uppercase tracking-widest py-3 flex items-center justify-center hover:bg-[#40342a] transition-colors">Reserve Table</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto w-full">
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-[#2D241E] mb-16 text-center">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#F0ECE3] p-8 border border-[#2D241E]/10 flex flex-col items-center text-center">
             <div className="w-16 h-16 bg-[#2D241E] text-[#FAF8F5] rounded-full flex items-center justify-center mb-6 text-2xl font-black italic">1</div>
             <h3 className="text-2xl font-black uppercase text-[#2D241E] mb-4">Artisanal Cafe</h3>
             <p className="text-[#2D241E]/70 font-medium">Enjoy our expertly crafted coffee, teas, and fresh pastries built to jumpstart your morning or accompany your evening vibe.</p>
          </div>
          <div className="bg-[#D9772B] p-8 border border-[#2D241E]/10 flex flex-col items-center text-center text-[#FAF8F5]">
             <div className="w-16 h-16 bg-[#FAF8F5] text-[#D9772B] rounded-full flex items-center justify-center mb-6 text-2xl font-black italic">2</div>
             <h3 className="text-2xl font-black uppercase text-[#FAF8F5] mb-4">Live Talent</h3>
             <p className="text-[#FAF8F5]/90 font-medium">From open mics to booked acoustic artists and stand-up comedians, experience the best local talent every single weekend.</p>
          </div>
          <div className="bg-[#F0ECE3] p-8 border border-[#2D241E]/10 flex flex-col items-center text-center">
             <div className="w-16 h-16 bg-[#2D241E] text-[#FAF8F5] rounded-full flex items-center justify-center mb-6 text-2xl font-black italic">3</div>
             <h3 className="text-2xl font-black uppercase text-[#2D241E] mb-4">Private Events</h3>
             <p className="text-[#2D241E]/70 font-medium">Book our stage and floor space for your private parties, corporate events, or specialized workshops.</p>
          </div>
        </div>
      </section>

      {/* Transparent Pricing Plan */}
      <section className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto w-full">
         <div className="text-center mb-16">
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] mb-4 text-[#D9772B]">No Hidden Fees</h3>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-[#2D241E]">Performers & Tables</h2>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="border border-[#2D241E]/10 bg-[#FAF8F5] p-8 md:p-12 flex flex-col">
               <h4 className="text-3xl font-black uppercase text-[#2D241E] mb-2">For Performers</h4>
               <p className="text-[#2D241E]/60 text-sm font-bold uppercase tracking-wider mb-8">Take The Stage</p>
               <div className="text-5xl font-black text-[#D9772B] mb-8">Free<span className="text-lg font-medium text-[#2D241E]/50 tracking-normal uppercase"> / slot</span></div>
               <ul className="space-y-4 text-sm font-medium text-[#2D241E]/80 mb-12 border-t border-[#2D241E]/10 pt-8 flex-1">
                  <li className="flex items-center gap-3"><span className="text-[#D9772B] font-black">✓</span> 15 to 30 minute sets</li>
                  <li className="flex items-center gap-3"><span className="text-[#D9772B] font-black">✓</span> Professional sound equipment</li>
                  <li className="flex items-center gap-3"><span className="text-[#D9772B] font-black">✓</span> Complimentary meal & drink</li>
                  <li className="flex items-center gap-3"><span className="text-[#D9772B] font-black">✓</span> Live recording provided</li>
               </ul>
               <Link to="/perform" className="block w-full text-center bg-[#2D241E] text-[#FAF8F5] py-4 text-xs font-black uppercase tracking-widest hover:bg-[#40342a] transition-colors mt-auto">Register Now</Link>
            </div>
            
            <div className="border border-[#D9772B] bg-[#F0ECE3] p-8 md:p-12 relative overflow-hidden flex flex-col">
               <div className="absolute top-6 right-[-40px] bg-[#D9772B] text-[#FAF8F5] text-[10px] font-black uppercase tracking-widest py-1 px-12 rotate-45">Popular</div>
               <h4 className="text-3xl font-black uppercase text-[#2D241E] mb-2">VIP Tables</h4>
               <p className="text-[#2D241E]/60 text-sm font-bold uppercase tracking-wider mb-8">Front Row Experience</p>
               <div className="text-5xl font-black text-[#D9772B] mb-8">$20<span className="text-lg font-medium text-[#2D241E]/50 tracking-normal uppercase"> / seat</span></div>
               <ul className="space-y-4 text-sm font-medium text-[#2D241E]/80 mb-12 border-t border-[#2D241E]/10 pt-8 flex-1">
                  <li className="flex items-center gap-3"><span className="text-[#D9772B] font-black">✓</span> Reserved priority seating</li>
                  <li className="flex items-center gap-3"><span className="text-[#D9772B] font-black">✓</span> Skip the queue</li>
                  <li className="flex items-center gap-3"><span className="text-[#D9772B] font-black">✓</span> 1 Premium Drink Included</li>
                  <li className="flex items-center gap-3"><span className="text-[#D9772B] font-black">✓</span> Meet & greet access</li>
               </ul>
               <Link to="/events" className="block w-full text-center bg-[#D9772B] text-[#FAF8F5] py-4 text-xs font-black uppercase tracking-widest hover:bg-[#E58536] transition-colors mt-auto">Book a Table</Link>
            </div>
         </div>
      </section>

      {/* Gallery Section */}
      <section className="bg-[#F0ECE3] py-16 px-6 w-full border-t border-[#2D241E]/10">
         <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
               <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-2 text-[#D9772B]">Glimpse the Vibe</h3>
               <h2 className="text-3xl font-black uppercase tracking-tighter text-[#2D241E]">Gallery</h2>
            </div>
            
            <div className="flex flex-wrap justify-center gap-2">
               <div className="w-32 h-32 md:w-40 md:h-40 bg-[#2D241E]/5 border border-[#2D241E]/10 flex flex-col items-center justify-center p-4 text-center hover:bg-[#2D241E]/10 transition-colors group cursor-pointer">
                  <span className="text-[#2D241E]/40 font-black uppercase tracking-widest text-[8px] md:text-[10px] group-hover:text-[#D9772B] transition-colors">Acoustic Friday</span>
               </div>
               <div className="w-48 h-32 md:w-64 md:h-40 bg-[#2D241E]/5 border border-[#2D241E]/10 flex flex-col items-center justify-center p-4 text-center hover:bg-[#2D241E]/10 transition-colors group cursor-pointer">
                  <span className="text-[#2D241E]/40 font-black uppercase tracking-widest text-[8px] md:text-[10px] group-hover:text-[#D9772B] transition-colors">Poetry Slam</span>
               </div>
               <div className="w-32 h-32 md:w-40 md:h-40 bg-[#2D241E]/5 border border-[#2D241E]/10 flex flex-col items-center justify-center p-4 text-center hover:bg-[#2D241E]/10 transition-colors group cursor-pointer">
                  <span className="text-[#2D241E]/40 font-black uppercase tracking-widest text-[8px] md:text-[10px] group-hover:text-[#D9772B] transition-colors">Barista</span>
               </div>
               <div className="w-48 h-32 md:w-64 md:h-40 bg-[#2D241E]/5 border border-[#2D241E]/10 flex flex-col items-center justify-center p-4 text-center hover:bg-[#2D241E]/10 transition-colors group cursor-pointer">
                  <span className="text-[#2D241E]/40 font-black uppercase tracking-widest text-[8px] md:text-[10px] group-hover:text-[#D9772B] transition-colors">Coffee</span>
               </div>
               <div className="w-32 h-32 md:w-40 md:h-40 bg-[#2D241E]/5 border border-[#2D241E]/10 flex flex-col items-center justify-center p-4 text-center hover:bg-[#2D241E]/10 transition-colors group cursor-pointer">
                  <span className="text-[#2D241E]/40 font-black uppercase tracking-widest text-[8px] md:text-[10px] group-hover:text-[#D9772B] transition-colors">Vintage</span>
               </div>
               <div className="w-32 h-32 md:w-40 md:h-40 bg-[#D9772B]/10 border border-[#D9772B]/20 flex flex-col items-center justify-center p-4 text-center hover:bg-[#D9772B]/20 transition-colors group cursor-pointer">
                  <span className="text-[#D9772B]/80 font-black uppercase tracking-widest text-[8px] md:text-[10px] group-hover:text-[#D9772B] transition-colors">+ More</span>
               </div>
            </div>
         </div>
      </section>

    </div>
  );
}
