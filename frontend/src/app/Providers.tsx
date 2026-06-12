"use client";

import { AuthProvider } from "@adolf94/ar-auth-client";
import { ReactNode, useEffect, useState } from "react";
import ThemeRegistry from "./ThemeRegistry";
import Navbar from "./Navbar";

export default function Providers({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <ThemeRegistry>{children}</ThemeRegistry>;
  }

  const authConfig = {
    authority: "https://auth.adolfrey.com/api",
    clientId: "santorini-acctg",
    redirectUri: window.location.origin + "/callback",
    scope: "openid profile email",
    isPrototype: true,
  };

  return (
    <AuthProvider config={authConfig}>
      <ThemeRegistry>
        <Navbar />
        {children}
      </ThemeRegistry>
    </AuthProvider>
  );
}
