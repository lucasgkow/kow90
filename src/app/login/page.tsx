"use client";

import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  async function signIn() {
    setLoading(true);
    const supabase = createClient();
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? window.location.origin;
    await supabase.auth.signInWithOAuth({
      provider: "azure",
      options: {
        scopes: "openid profile email offline_access",
        redirectTo: `${siteUrl}/auth/callback`,
      },
    });
  }

  return (
    <main className="flex flex-1 items-center justify-center p-6">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">KOW 90</CardTitle>
          <CardDescription>Sign in with your KOW account to continue.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full" onClick={signIn} disabled={loading}>
            {loading ? "Redirecting…" : "Sign in with Microsoft"}
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
