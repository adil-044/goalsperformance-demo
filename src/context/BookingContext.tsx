"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  BOOKING_STORAGE_KEY,
  clearDraft,
  createConfirmedBooking,
  EMPTY_DRAFT,
  getUpcomingBookings,
  readBookings,
  readDraft,
  writeBookings,
  writeDraft,
  type BookingDraft,
  type SavedBooking,
} from "@/lib/booking";
import { addMinutesToTime } from "@/lib/time";
import type { GoalChip, ServiceId } from "@/lib/services";
import { getService } from "@/lib/services";
import { registerGsap, ScrollTrigger } from "@/lib/gsap";

export type BookingOpenSource = "generic" | "service" | "view" | "reschedule";

interface BookingContextValue {
  bookings: SavedBooking[];
  upcoming: SavedBooking[];
  draft: BookingDraft;
  storageWarning: string | null;
  drawerOpen: boolean;
  drawerSource: BookingOpenSource;
  viewingReference: string | null;
  confirmingCancel: string | null;
  lastConfirmed: SavedBooking | null;
  openDrawer: (opts?: {
    serviceId?: ServiceId;
    source?: BookingOpenSource;
    viewReference?: string;
    rescheduleReference?: string;
  }) => void;
  closeDrawer: () => void;
  setDraft: (patch: Partial<BookingDraft>) => void;
  setStep: (step: number) => void;
  resetDraft: () => void;
  confirmBooking: () => SavedBooking | null;
  cancelBooking: (reference: string) => void;
  requestCancel: (reference: string | null) => void;
  rescheduleBooking: (reference: string, dateKey: string, time: string) => boolean;
  setViewingReference: (reference: string | null) => void;
  clearLastConfirmed: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<SavedBooking[]>([]);
  const [draft, setDraftState] = useState<BookingDraft>(EMPTY_DRAFT);
  const [hydrated, setHydrated] = useState(false);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSource, setDrawerSource] = useState<BookingOpenSource>("generic");
  const [viewingReference, setViewingReference] = useState<string | null>(null);
  const [confirmingCancel, setConfirmingCancel] = useState<string | null>(null);
  const [lastConfirmed, setLastConfirmed] = useState<SavedBooking | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  // Hydrate from storage after mount
  useEffect(() => {
    const stored = readBookings();
    setBookings(stored);
    const existingDraft = readDraft();
    if (existingDraft) setDraftState(existingDraft);
    setHydrated(true);
  }, []);

  // Cross-tab sync
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === BOOKING_STORAGE_KEY) {
        setBookings(readBookings());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Persist draft
  useEffect(() => {
    if (!hydrated) return;
    if (draft.serviceId || draft.name || draft.step > 1) {
      writeDraft(draft);
    }
  }, [draft, hydrated]);

  // Refresh ScrollTrigger when banner appears
  useEffect(() => {
    if (!hydrated) return;
    registerGsap();
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 50);
    return () => window.clearTimeout(id);
  }, [bookings, hydrated]);

  const persist = useCallback((next: SavedBooking[]) => {
    setBookings(next);
    const ok = writeBookings(next);
    if (!ok) {
      setStorageWarning(
        "Couldn’t save to this browser’s storage. Your booking still works for this session.",
      );
    } else {
      setStorageWarning(null);
    }
  }, []);

  const setDraft = useCallback((patch: Partial<BookingDraft>) => {
    setDraftState((d) => ({ ...d, ...patch }));
  }, []);

  const setStep = useCallback((step: number) => {
    setDraftState((d) => ({ ...d, step }));
  }, []);

  const resetDraft = useCallback(() => {
    setDraftState(EMPTY_DRAFT);
    clearDraft();
    setLastConfirmed(null);
    setViewingReference(null);
  }, []);

  const openDrawer = useCallback(
    (opts?: {
      serviceId?: ServiceId;
      source?: BookingOpenSource;
      viewReference?: string;
      rescheduleReference?: string;
    }) => {
      triggerRef.current = document.activeElement as HTMLElement | null;
      const source = opts?.source ?? (opts?.serviceId ? "service" : "generic");
      setDrawerSource(source);

      if (opts?.viewReference) {
        setViewingReference(opts.viewReference);
        setDraftState((d) => ({ ...d, step: 5, mode: "create" }));
      } else if (opts?.rescheduleReference) {
        const existing = bookings.find((b) => b.reference === opts.rescheduleReference);
        if (existing) {
          setViewingReference(null);
          setDraftState({
            serviceId: existing.serviceId,
            dateKey: null,
            time: null,
            name: existing.name,
            goal: existing.goal,
            notes: existing.notes,
            step: 2,
            mode: "reschedule",
            rescheduleReference: existing.reference,
          });
        }
      } else if (opts?.serviceId) {
        setViewingReference(null);
        setLastConfirmed(null);
        setDraftState((d) => ({
          ...d,
          serviceId: opts.serviceId!,
          dateKey: null,
          time: null,
          step: 2,
          mode: "create",
          rescheduleReference: null,
        }));
      } else if (lastConfirmed) {
        // Fresh draft after confirmation
        setDraftState(EMPTY_DRAFT);
        clearDraft();
        setLastConfirmed(null);
        setViewingReference(null);
      } else {
        // Resume unfinished draft or start at 1
        setViewingReference(null);
      }

      setDrawerOpen(true);
    },
    [bookings, lastConfirmed],
  );

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
    setConfirmingCancel(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus?.();
    });
  }, []);

  const confirmBooking = useCallback((): SavedBooking | null => {
    if (
      !draft.serviceId ||
      !draft.dateKey ||
      !draft.time ||
      !draft.name.trim() ||
      !draft.goal
    ) {
      return null;
    }

    if (draft.mode === "reschedule" && draft.rescheduleReference) {
      const service = getService(draft.serviceId);
      const next = bookings.map((b) => {
        if (b.reference !== draft.rescheduleReference) return b;
        return {
          ...b,
          dateKey: draft.dateKey!,
          time: draft.time!,
          endTime: addMinutesToTime(draft.time!, service.durationMinutes),
          updatedAt: new Date().toISOString(),
          sequence: b.sequence + 1,
          status: "confirmed" as const,
        };
      });
      const updated = next.find((b) => b.reference === draft.rescheduleReference)!;
      persist(next);
      setLastConfirmed(updated);
      setDraftState((d) => ({
        ...d,
        step: 5,
        mode: "create",
        rescheduleReference: null,
      }));
      clearDraft();
      return updated;
    }

    const created = createConfirmedBooking({
      serviceId: draft.serviceId,
      dateKey: draft.dateKey,
      time: draft.time,
      name: draft.name,
      goal: draft.goal,
      notes: draft.notes,
      existing: bookings,
    });
    persist([...bookings, created]);
    setLastConfirmed(created);
    setDraftState((d) => ({ ...d, step: 5 }));
    clearDraft();
    return created;
  }, [bookings, draft, persist]);

  const cancelBooking = useCallback(
    (reference: string) => {
      const next = bookings.map((b) =>
        b.reference === reference
          ? {
              ...b,
              status: "cancelled" as const,
              updatedAt: new Date().toISOString(),
            }
          : b,
      );
      persist(next);
      setConfirmingCancel(null);
      if (viewingReference === reference) setViewingReference(null);
      if (lastConfirmed?.reference === reference) setLastConfirmed(null);
    },
    [bookings, lastConfirmed, persist, viewingReference],
  );

  const rescheduleBooking = useCallback(
    (reference: string, dateKey: string, time: string) => {
      const existing = bookings.find((b) => b.reference === reference);
      if (!existing) return false;
      const service = getService(existing.serviceId);
      const next = bookings.map((b) =>
        b.reference === reference
          ? {
              ...b,
              dateKey,
              time,
              endTime: addMinutesToTime(time, service.durationMinutes),
              updatedAt: new Date().toISOString(),
              sequence: b.sequence + 1,
            }
          : b,
      );
      persist(next);
      return true;
    },
    [bookings, persist],
  );

  const upcoming = useMemo(() => getUpcomingBookings(bookings), [bookings]);

  const value = useMemo<BookingContextValue>(
    () => ({
      bookings,
      upcoming,
      draft,
      storageWarning,
      drawerOpen,
      drawerSource,
      viewingReference,
      confirmingCancel,
      lastConfirmed,
      openDrawer,
      closeDrawer,
      setDraft,
      setStep,
      resetDraft,
      confirmBooking,
      cancelBooking,
      requestCancel: setConfirmingCancel,
      rescheduleBooking,
      setViewingReference,
      clearLastConfirmed: () => setLastConfirmed(null),
    }),
    [
      bookings,
      upcoming,
      draft,
      storageWarning,
      drawerOpen,
      drawerSource,
      viewingReference,
      confirmingCancel,
      lastConfirmed,
      openDrawer,
      closeDrawer,
      setDraft,
      setStep,
      resetDraft,
      confirmBooking,
      cancelBooking,
      rescheduleBooking,
    ],
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within BookingProvider");
  return ctx;
}
