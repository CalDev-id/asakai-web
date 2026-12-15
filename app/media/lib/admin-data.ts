"use client";

import { useEffect, useState } from "react";

type CacheEntry = { data: unknown; expiresAt: number };
type AdminDataState<T> = {
  data: T | null;
  loading: boolean;
  error: AdminDataError | null;
};
type InternalAdminDataState<T> = AdminDataState<T> & { key: string };

const CACHE_TTL_MS = 15_000;
const cache = new Map<string, CacheEntry>();
const pending = new Map<string, Promise<unknown>>();
const revisions = new Map<string, number>();

export class AdminDataError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "AdminDataError";
    this.status = status;
  }
}

function normalizeKey(path: string) {
  return path.split("/").filter(Boolean).join("/");
}

function getEndpoint(path: string) {
  const suffix = normalizeKey(path).split("/").map(encodeURIComponent).join("/");
  return "/media/api/admin/" + suffix;
}

async function requestAdminData<T>(path: string): Promise<T> {
  const response = await fetch(getEndpoint(path), {
    method: "GET",
    cache: "no-store",
    credentials: "same-origin",
    headers: { accept: "application/json" },
  });

  const payload = await response.json().catch(() => null) as { error?: string } | null;

  if (response.status === 401) {
    window.location.replace("/media/login/");
    throw new AdminDataError("Sesi login telah berakhir.", 401);
  }

  if (!response.ok) {
    throw new AdminDataError(
      payload?.error || "Data admin tidak dapat dimuat. Coba lagi.",
      response.status,
    );
  }

  return payload as T;
}

function loadAdminData<T>(path: string): Promise<T> {
  const key = normalizeKey(path);
  const cached = cache.get(key);
  if (cached && cached.expiresAt > Date.now()) {
    return Promise.resolve(cached.data as T);
  }

  const existing = pending.get(key);
  if (existing) return existing as Promise<T>;

  const revision = revisions.get(key) ?? 0;
  let request: Promise<T>;
  request = requestAdminData<T>(key)
    .then((data) => {
      if ((revisions.get(key) ?? 0) === revision) {
        cache.set(key, { data, expiresAt: Date.now() + CACHE_TTL_MS });
      }
      return data;
    })
    .finally(() => {
      if (pending.get(key) === request) pending.delete(key);
    });

  pending.set(key, request);
  return request;
}

export function prefetchAdminData(path: string) {
  return loadAdminData(path);
}

export function invalidateAdminData(...paths: string[]) {
  if (paths.length === 0) {
    cache.clear();
    return;
  }

  for (const path of paths) {
    const key = normalizeKey(path);
    cache.delete(key);
    revisions.set(key, (revisions.get(key) ?? 0) + 1);
    pending.delete(key);
  }
}

export function useAdminData<T>(path: string): AdminDataState<T> {
  const key = normalizeKey(path);
  const [state, setState] = useState<InternalAdminDataState<T>>(() => {
    const cached = cache.get(key);
    return {
      key,
      data: (cached?.data as T | undefined) ?? null,
      loading: !cached,
      error: null,
    };
  });

  useEffect(() => {
    let active = true;
    const cached = cache.get(key);

    if (cached && cached.expiresAt > Date.now()) {
      setState({ key, data: cached.data as T, loading: false, error: null });
      return () => { active = false; };
    }

    setState((current) => ({
      key,
      data: current.key === key ? current.data : (cached?.data as T | undefined) ?? null,
      loading: current.key === key ? current.data === null : !cached,
      error: null,
    }));

    void loadAdminData<T>(key)
      .then((data) => {
        if (active) setState({ key, data, loading: false, error: null });
      })
      .catch((cause: unknown) => {
        if (!active) return;
        const error = cause instanceof AdminDataError
          ? cause
          : new AdminDataError("Layanan admin tidak dapat dihubungi.", 0);

        if (error.status === 401 || error.status === 403) {
          cache.delete(key);
          setState({ key, data: null, loading: false, error });
          return;
        }

        setState((current) => ({
          key,
          data: current.key === key ? current.data : null,
          loading: false,
          error,
        }));
      });

    return () => { active = false; };
  }, [key]);

  if (state.key !== key) {
    const cached = cache.get(key);
    return {
      data: (cached?.data as T | undefined) ?? null,
      loading: !cached,
      error: null,
    };
  }

  return { data: state.data, loading: state.loading, error: state.error };
}
