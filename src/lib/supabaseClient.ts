import { createClient } from "@supabase/supabase-js";

function getSupabaseProjectUrl(rawUrl: string): string {
  let url: URL;

  try {
    url = new URL(rawUrl.trim());
  } catch {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL must be a valid Supabase Project URL.");
  }

  const isLocalHttp =
    url.protocol === "http:" &&
    (url.hostname === "localhost" || url.hostname === "127.0.0.1");

  if (url.protocol !== "https:" && !isLocalHttp) {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL must use HTTPS (except for local development).");
  }

  if (url.username || url.password || url.search || url.hash) {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL must contain only the project URL, without credentials, query parameters, or fragments.");
  }

  // Supabase clients append /auth/v1, /rest/v1 and /storage/v1 themselves.
  // Some dashboards expose the Data API URL ending in /rest/v1; normalize
  // that known mistake to the project root so auth requests reach /auth/v1.
  const normalizedPath = url.pathname.replace(/\/+$/, "");
  if (normalizedPath === "" || normalizedPath === "/") {
    url.pathname = "/";
  } else if (normalizedPath === "/rest/v1") {
    url.pathname = "/";
  } else {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL must be the project root URL, not a service endpoint such as /rest/v1.");
  }

  return url.toString().replace(/\/$/, "");
}

const rawSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!rawSupabaseUrl || !supabaseKey) {
  throw new Error(
    "Supabase configuration is missing. Set NEXT_PUBLIC_SUPABASE_URL and either NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY or NEXT_PUBLIC_SUPABASE_ANON_KEY."
  );
}

const supabaseUrl = getSupabaseProjectUrl(rawSupabaseUrl);

export const supabase = createClient(supabaseUrl, supabaseKey);
