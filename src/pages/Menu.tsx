import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { Coffee, Plus } from "lucide-react";

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
};

// Mock data if db fails or is empty
const MOCK_MENU: MenuItem[] = [
  { id: "1", name: "Acoustic Espresso", description: "Double shot of single-origin beans.", price: 4.50, category: "Coffee" },
  { id: "2", name: "Smooth Jazz Latte", description: "Silky steamed milk with a hint of vanilla.", price: 5.50, category: "Coffee" },
  { id: "3", name: "Open Mic Burger", description: "Smash patty, cheddar, house sauce, brioche bun.", price: 14.00, category: "Food" },
  { id: "4", name: "Encore Fries", description: "Truffle oil, parmesan, parsley.", price: 8.00, category: "Food" },
];

export default function Menu() {
  const [menu, setMenu] = useState<MenuItem[]>(MOCK_MENU);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "menu"));
        if (!querySnapshot.empty) {
          const items: MenuItem[] = [];
          querySnapshot.forEach((doc) => {
            items.push({ id: doc.id, ...doc.data() } as MenuItem);
          });
          setMenu(items);
        }
      } catch (e) {
        console.error("Error fetching menu, using mock", e);
      }
    };
    fetchMenu();
  }, []);

  const categories = Array.from(new Set(menu.map(item => item.category)));

  return (
    <div className="max-w-5xl mx-auto px-4 py-24 min-h-[calc(100vh-80px)]">
      <div className="text-center mb-16">
        <h1 className="font-black uppercase tracking-tighter text-5xl md:text-7xl mb-4 text-[#2D241E]">The Menu</h1>
        <div className="w-24 h-2 bg-[#D9772B] mx-auto opacity-70"></div>
      </div>

      <div className="space-y-16">
        {categories.map(category => (
          <div key={category}>
            <h2 className="font-black uppercase tracking-widest text-2xl md:text-3xl text-[#D9772B] mb-8 border-b border-[#2D241E]/10 pb-4">
              {category}
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {menu.filter(item => item.category === category).map(item => (
                <div key={item.id} className="flex justify-between items-start group">
                  <div className="pr-4">
                    <h3 className="text-xl font-bold text-[#2D241E] mb-2 uppercase">{item.name}</h3>
                    <p className="text-sm text-[#2D241E]/70 font-light leading-relaxed font-serif italic">{item.description}</p>
                  </div>
                  <div className="flex flex-col items-end gap-3 min-w-[70px]">
                    <span className="font-black text-xl text-[#D9772B]">${item.price.toFixed(2)}</span>
                    <button className="px-3 py-1 border border-[#2D241E]/20 text-[#2D241E] text-[10px] font-black uppercase tracking-widest hover:bg-[#D9772B] hover:text-[#FAF8F5] hover:border-[#D9772B] transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                      Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
