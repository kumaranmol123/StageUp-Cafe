import { useState } from "react";

interface Performer {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: string;
  date: string;
  duration: string;
  link: string;
  status: "pending" | "approved" | "rejected";
}

export default function AdminDashboard() {
  const [performers, setPerformers] = useState<Performer[]>([
    {
      id: "1",
      name: "Marcus Chen",
      email: "marcus@example.com",
      phone: "555-0101",
      type: "Stand-up Comedy",
      date: "2024-05-20",
      duration: "15",
      link: "https://youtube.com/watch?v=...",
      status: "approved"
    },
    {
      id: "2",
      name: "Sarah Jenkins",
      email: "sarahj@example.com",
      phone: "555-0102",
      type: "Acoustic Band",
      date: "2024-05-21",
      duration: "45",
      link: "https://soundcloud.com/...",
      status: "pending"
    }
  ]);

  const handleUpdateStatus = (id: string, newStatus: "approved" | "rejected") => {
    setPerformers(prev => prev.map(p => p.id === id ? { ...p, status: newStatus } : p));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 min-h-[calc(100vh-80px)] font-sans">
      <h1 className="text-3xl font-black uppercase mb-8 text-[#2D241E]">Admin Dashboard</h1>
      
      <div className="bg-[#F0ECE3] border border-[#2D241E]/10 p-6 rounded-none">
        <h2 className="text-[10px] uppercase font-black tracking-[0.2em] text-[#D9772B] mb-6 border-b border-[#2D241E]/10 pb-4">Performer Applications</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-[#2D241E]/70">
            <thead className="w-full text-[10px] text-[#2D241E] uppercase tracking-[0.2em] bg-[#2D241E]/10 font-black">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Details</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Link</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {performers.map(p => (
                <tr key={p.id} className="border-b border-[#2D241E]/10 hover:bg-[#2D241E]/5 font-medium">
                  <td className="px-6 py-4 text-[#2D241E]">{p.name}</td>
                  <td className="px-6 py-4">{p.type}</td>
                  <td className="px-6 py-4">{p.date}</td>
                  <td className="px-6 py-4">
                    {p.link ? <a href={p.link} target="_blank" rel="noreferrer" className="text-[#D9772B] hover:underline font-bold">View</a> : "N/A"}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-sm text-[10px] tracking-widest font-black uppercase ${p.status === 'approved' ? 'text-green-600 bg-green-500/10' : p.status === 'rejected' ? 'text-red-500 bg-red-500/10' : 'text-[#D9772B] bg-[#D9772B]/10'}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 flex gap-2">
                    {p.status === "pending" && (
                      <>
                        <button onClick={() => handleUpdateStatus(p.id, "approved")} className="px-3 py-1 bg-green-500/10 text-green-600 border border-green-500/20 font-black uppercase text-[10px] hover:bg-green-500/20 transition-colors">Approve</button>
                        <button onClick={() => handleUpdateStatus(p.id, "rejected")} className="px-3 py-1 bg-red-500/10 text-red-500 border border-red-500/20 font-black uppercase text-[10px] hover:bg-red-500/20 transition-colors">Reject</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
              {performers.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-[#2D241E]/40 uppercase text-xs tracking-widest font-black">No applications found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
