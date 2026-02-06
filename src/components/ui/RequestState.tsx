"use client";

export default function RequestState({
  loading,
  error,
  className = "mt-8 text-sm",
}: {
  loading: boolean;
  error: string | null;
  className?: string;
}) {
  if (loading) return <p className={`${className} text-gray-500`}>Loading…</p>;
  if (error) return <p className={`${className} text-red-600`}>{error}</p>;
  return null;
}
