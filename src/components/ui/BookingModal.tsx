"use client";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRoom?: string | null;
}

export default function BookingModal({ isOpen, onClose, selectedRoom }: BookingModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-dark-2 border border-gold/10 p-8 max-w-md w-full mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-cormorant text-2xl text-gold">Book a Room</h2>
          <button onClick={onClose} className="text-cream/50 hover:text-cream">
            &times;
          </button>
        </div>
        <p className="text-cream/60 text-sm">
          Booking form for {selectedRoom || "selected room"} — coming soon.
        </p>
      </div>
    </div>
  );
}
