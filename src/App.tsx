import React, { useState } from 'react';
import Modal from './components/Modal';

const CAMPING_GEAR = [
  { id: 1, name: 'Tent', weight: 3500 },
  { id: 2, name: 'Sleeping Bag', weight: 1200 },
  { id: 3, name: 'Camping Stove', weight: 800 }
];

export default function App() {
  // Tilamuuttujat eri pop-upeille
  const [isCampingOpen, setIsCampingOpen] = useState(false);
  const [isBlueModalOpen, setIsBlueModalOpen] = useState(false);
  const [isGreenModalOpen, setIsGreenModalOpen] = useState(false);

  const totalWeight = CAMPING_GEAR.reduce((sum, item) => sum + item.weight, 0);

  return (
    <div className="p-8">
      
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Camping Trip Summary</h2>
        <p className="text-xl font-black text-blue-800 mb-4">
          Backpack weight: {totalWeight} g
        </p>
        <button 
          onClick={() => setIsCampingOpen(true)} 
          className="bg-zinc-800 text-white px-4 py-2 rounded shadow hover:bg-zinc-700"
        >
          View Equipment
        </button>

        {/* Retkeilyvarusteiden pop-up (alkuperäisellä tyylillä) */}
        {isCampingOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-xl shadow-2xl w-80 relative">
              <h3 className="text-xl font-bold mb-4">Packed Items</h3>
              <ul className="mb-6 space-y-2">
                {CAMPING_GEAR.map(item => (
                  <li key={item.id} className="border-b pb-1 flex justify-between">
                    <span>{item.name}</span>
                    <span className="text-gray-500">{item.weight} g</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => setIsCampingOpen(false)} 
                className="w-full bg-gray-200 text-gray-800 font-bold py-2 rounded hover:bg-gray-300"
              >
                Close Window
              </button>
            </div>
          </div>
        )}
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Modaalin testaus</h2>
        
        <div className="flex gap-2">
          {/* Sininen nappi */}
          <button 
            onClick={() => setIsBlueModalOpen(true)}
            className="bg-[#1d4ed8] text-white px-4 py-2 rounded font-bold shadow hover:bg-blue-800"
          >
            Näytä tiedot
          </button>

          {/* Vihreä nappi (kuvan mukaisella mustalla reunuksella) */}
          <button 
            onClick={() => setIsGreenModalOpen(true)}
            className="bg-[#15803d] text-white border-2 border-black px-4 py-2 rounded font-bold shadow hover:bg-green-800"
          >
            Näytä tiedot
          </button>
        </div>

        {/* Sininen modaali */}
        <Modal isOpen={isBlueModalOpen} onClose={() => setIsBlueModalOpen(false)}>
          <h2 className="text-xl font-bold mb-2">Ensimmäinen pop-up</h2>
          <p className="text-gray-600">Tämä on ensimmäisen napin sisältö.</p>
        </Modal>

        {/* Vihreä modaali (Täsmälleen kuvakaappauksen teksteillä) */}
        <Modal isOpen={isGreenModalOpen} onClose={() => setIsGreenModalOpen(false)}>
          <h2 className="text-[22px] leading-tight font-bold text-[#16a34a] mb-4">
            Second popup with same<br/>Modal component!!!
          </h2>
          <p className="text-gray-600 text-sm">
            Content changes but the Modal is the same!
          </p>
        </Modal>

      </div>
    </div>
  );
}