"use client";

import { useState, useCallback } from "react";

export function useBookingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);

  const open = useCallback((roomId?: string) => {
    setSelectedRoom(roomId ?? null);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setSelectedRoom(null);
  }, []);

  return { isOpen, selectedRoom, open, close };
}
