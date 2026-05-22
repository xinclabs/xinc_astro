// App state: auth + tickets, persisted to AsyncStorage.
// All mutations go through async functions whose signatures match a future
// real backend — swap the AsyncStorage bodies for fetch() calls later.
import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AudienceType, SEED_TICKETS, Ticket } from '../data/content';
import { PLANETS, PlanetId } from '../data/planets';

const K_USER = 'xinc.user';
const K_TICKETS = 'xinc.tickets';

export type User = {
  name: string;
  email: string;
  audience: AudienceType;
  organization?: string;
};

type Store = {
  ready: boolean;
  user: User | null;
  tickets: Ticket[];
  signIn: (email: string, _password: string) => Promise<void>;
  signUp: (
    name: string,
    email: string,
    _password: string,
    audience?: AudienceType,
    organization?: string,
  ) => Promise<void>;
  signOut: () => Promise<void>;
  createBooking: (input: {
    planet: PlanetId;
    sessionTitle: string;
    date: string;
    time: string;
    booth: string;
    site?: string;
    seats?: string[];
    targets?: PlanetId[];
    amount?: number;
    guests: number;
  }) => Promise<Ticket>;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [tickets, setTickets] = useState<Ticket[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const [u, t] = await Promise.all([
          AsyncStorage.getItem(K_USER),
          AsyncStorage.getItem(K_TICKETS),
        ]);
        if (u) {
          const parsed = JSON.parse(u) as Partial<User>;
          setUser({
            name: parsed.name || 'Astronaut',
            email: parsed.email || 'guest@xincastro.com',
            audience: parsed.audience || 'guest',
            organization: parsed.organization,
          });
        }
        setTickets(t ? JSON.parse(t) : SEED_TICKETS);
      } catch {
        setTickets(SEED_TICKETS);
      } finally {
        setReady(true);
      }
    })();
  }, []);

  const persistTickets = useCallback(async (next: Ticket[]) => {
    setTickets(next);
    await AsyncStorage.setItem(K_TICKETS, JSON.stringify(next));
  }, []);

  const signIn = useCallback(async (email: string) => {
    const name = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    const u: User = { name: name || 'Astronaut', email, audience: 'guest' };
    setUser(u);
    await AsyncStorage.setItem(K_USER, JSON.stringify(u));
  }, []);

  const signUp = useCallback(
    async (
      name: string,
      email: string,
      _password: string,
      audience: AudienceType = 'guest',
      organization?: string,
    ) => {
      const u: User = {
        name: name || 'Astronaut',
        email,
        audience,
        organization: organization?.trim() || undefined,
      };
      setUser(u);
      await AsyncStorage.setItem(K_USER, JSON.stringify(u));
    },
    [],
  );

  const signOut = useCallback(async () => {
    setUser(null);
    await AsyncStorage.removeItem(K_USER);
  }, []);

  const createBooking = useCallback<Store['createBooking']>(
    async (input) => {
      const p = PLANETS[input.planet];
      const ticket: Ticket = {
        id: 'XA-' + Math.floor(1000 + Math.random() * 9000),
        planet: input.planet,
        experience: input.sessionTitle,
        date: input.date,
        time: input.time,
        booth: input.booth,
        site: input.site,
        seats: input.seats,
        targets: input.targets,
        price: input.amount ?? p.price * input.guests,
        guests: input.guests,
        status: 'upcoming',
      };
      await persistTickets([ticket, ...tickets]);
      return ticket;
    },
    [tickets, persistTickets],
  );

  return (
    <Ctx.Provider
      value={{ ready, user, tickets, signIn, signUp, signOut, createBooking }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useStore must be used within StoreProvider');
  return v;
}
