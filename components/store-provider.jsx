'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { api } from '@/lib/api';

const Store = createContext(null);
const empty = { items: [], subtotal: 0 };

function guest() {
  let id = localStorage.getItem('2brother-guest');
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('2brother-guest', id);
  }
  return id;
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(empty);
  const [account, setAccount] = useState(null);
  const [ready, setReady] = useState(false);
  const [cartError, setCartError] = useState(null);
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const getCredentials = useCallback(() => ({
    guestId: guest(), token: sessionStorage.getItem('2brother-token') || undefined
  }), []);

  const call = useCallback(async (path, options) => {
    const credentials = getCredentials();
    try {
      return await api(path, { ...credentials, ...options });
    } catch (error) {
      if ((error.status === 401 || error.status === 403) && credentials.token) {
        sessionStorage.removeItem('2brother-token');
        setAccount(null);
      }
      throw error;
    }
  }, [getCredentials]);

  const refresh = useCallback(async () => {
    try {
      setCart(await call('cart'));
      setCartError(null);
    } catch (error) {
      setCartError(error);
    }
  }, [call]);

  useEffect(() => {
    let active = true;
    async function initialize() {
      if (getCredentials().token) {
        try {
          const profile = await call('auth/me');
          if (active) setAccount(profile);
        } catch {}
      }
      if (active) {
        await refresh();
        if (active) setReady(true);
      }
    }
    initialize();
    return () => { active = false; };
  }, [call, getCredentials, refresh]);

  async function mutate(path, method, body) {
    if (lock.current) throw new Error('Please wait for the current cart change.');
    lock.current = true;
    setBusy(true);
    try {
      setCart(await call(path, { method, body }));
      setCartError(null);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  async function signIn(idToken) {
    const { user, token } = await api('auth/google', { method: 'POST', body: { idToken } });
    const merged = await api('cart/merge', { token, guestId: guest(), method: 'POST' });
    sessionStorage.setItem('2brother-token', token);
    setAccount(user);
    setCart(merged);
    setCartError(null);
  }

  async function signOut() {
    sessionStorage.removeItem('2brother-token');
    window.google?.accounts.id.disableAutoSelect();
    setAccount(null);
    setCart(empty);
    await refresh();
  }

  return <Store.Provider value={{ cart, account, ready, cartError, busy, call, refresh, mutate, signIn, signOut }}>
    {children}
  </Store.Provider>;
}

export function useStore() { return useContext(Store); }
