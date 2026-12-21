"use client";

import React from "react";
import { useGlobalization } from "./GlobalizationContext";

export function IndiaOnlyAffiliateBlock({
  children,
}: {
  children: React.ReactNode;
}) {
  const { currency } = useGlobalization();
  if (currency !== "INR") return null;
  return <>{children}</>;
}
