function readPublicUrl(
  value: string | undefined,
  fallback: string,
  envName: string,
) {
  const candidate = value?.trim() || fallback;

  try {
    return new URL(candidate).toString().replace(/\/$/, "");
  } catch {
    throw new Error(
      `${envName} must be a valid absolute URL. Received: "${value ?? ""}"`,
    );
  }
}

export const env = {
  siteUrl: readPublicUrl(
    process.env.NEXT_PUBLIC_SITE_URL,
    "http://localhost:3000",
    "NEXT_PUBLIC_SITE_URL",
  ),
  apiUrl: readPublicUrl(
    process.env.NEXT_PUBLIC_API_URL,
    "http://localhost:3001",
    "NEXT_PUBLIC_API_URL",
  ),
} as const;
