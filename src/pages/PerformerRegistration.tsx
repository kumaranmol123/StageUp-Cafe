import { useState } from "react";
import { Mic2, CheckCircle2 } from "lucide-react";

export default function PerformerRegistration() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    type: "",
    duration: "",
    date: "",
    link: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate submission
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", phone: "", type: "", duration: "", date: "", link: "" });
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-24 min-h-[calc(100vh-80px)]">
      <div className="text-center mb-16">
        <h1 className="font-black tracking-tighter text-5xl md:text-7xl mb-4 text-[#2D241E] uppercase">Perform</h1>
        <p className="text-[#2D241E]/70 text-lg uppercase tracking-[0.2em] font-bold">Looking for a stage? We have one waiting for you.</p>
      </div>

      <div className="bg-[#F0ECE3] border border-[#2D241E]/10 p-8 md:p-12 relative overflow-hidden">
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#D9772B] opacity-10 rounded-bl-full"></div>

        {status === "success" ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <CheckCircle2 size={64} className="text-[#D9772B] mb-6" />
            <h2 className="text-2xl font-black uppercase text-[#2D241E] mb-2">Application Received</h2>
            <p className="text-[#2D241E]/70">We will review your profile and get back to you soon.</p>
            <button 
              onClick={() => setStatus("idle")}
              className="mt-8 px-6 py-2 border border-[#2D241E]/20 text-[#2D241E]/70 hover:text-[#2D241E] hover:border-[#2D241E] uppercase tracking-[0.2em] text-[10px] font-black transition-colors"
            >
              Submit Another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[#D9772B]">Full Name</label>
                <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full bg-[#2D241E]/5 border border-[#2D241E]/20 p-3 text-[#2D241E] focus:outline-none focus:border-[#D9772B] transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[#D9772B]">Phone Number</label>
                <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-[#2D241E]/5 border border-[#2D241E]/20 p-3 text-[#2D241E] focus:outline-none focus:border-[#D9772B] transition-colors" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[#D9772B]">Email Address</label>
              <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-[#2D241E]/5 border border-[#2D241E]/20 p-3 text-[#2D241E] focus:outline-none focus:border-[#D9772B] transition-colors" />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[#D9772B]">Performance Type</label>
                <select required name="type" value={formData.type} onChange={handleChange} className="w-full bg-[#2D241E]/5 border border-[#2D241E]/20 p-3 text-[#2D241E] focus:outline-none focus:border-[#D9772B] transition-colors appearance-none text-sm">
                  <option value="" className="bg-[#FAF8F5]">Select...</option>
                  <option value="Live Music" className="bg-[#FAF8F5]">Live Music</option>
                  <option value="Stand-up Comedy" className="bg-[#FAF8F5]">Stand-up Comedy</option>
                  <option value="Poetry" className="bg-[#FAF8F5]">Poetry</option>
                  <option value="Acoustic Band" className="bg-[#FAF8F5]">Acoustic Band</option>
                  <option value="Other" className="bg-[#FAF8F5]">Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[#D9772B]">Duration (mins)</label>
                <select required name="duration" value={formData.duration} onChange={handleChange} className="w-full bg-[#2D241E]/5 border border-[#2D241E]/20 p-3 text-[#2D241E] focus:outline-none focus:border-[#D9772B] transition-colors appearance-none text-sm">
                  <option value="" className="bg-[#FAF8F5]">Select...</option>
                  <option value="15" className="bg-[#FAF8F5]">15 Minutes</option>
                  <option value="30" className="bg-[#FAF8F5]">30 Minutes</option>
                  <option value="45" className="bg-[#FAF8F5]">45 Minutes</option>
                  <option value="60" className="bg-[#FAF8F5]">60+ Minutes</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[#D9772B]">Preferred Date</label>
                <input required type="date" name="date" value={formData.date} onChange={handleChange} className="w-full bg-[#2D241E]/5 border border-[#2D241E]/20 p-3 text-[#2D241E] focus:outline-none focus:border-[#D9772B] transition-colors" style={{ colorScheme: "light" }} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[#D9772B]">Link to Sample (Video/Audio)</label>
                <input type="url" name="link" placeholder="YouTube, SoundCloud, etc." value={formData.link} onChange={handleChange} className="w-full bg-[#2D241E]/5 border border-[#2D241E]/20 p-3 text-[#2D241E] focus:outline-none focus:border-[#D9772B] transition-colors" />
              </div>
            </div>
            
            {status === "error" && <p className="text-red-500 text-[10px] uppercase font-black tracking-widest mt-2">{`Failed to submit application. Please try again.`}</p>}

            <button 
              disabled={status === "submitting"}
              type="submit" 
              className="w-full mt-8 py-4 bg-[#D9772B] text-[#FAF8F5] text-xs font-black uppercase tracking-[0.2em] hover:bg-[#E58536] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {status === "submitting" ? "Submitting..." : <><Mic2 size={18} /> Apply for Slot</>}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
