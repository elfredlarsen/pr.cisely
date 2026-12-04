import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Nulstil adgangskode · pr:cisely" },
      { name: "description", content: "Vælg en ny adgangskode." },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  // Supabase emitter PASSWORD_RECOVERY når recovery-linket sætter sessionen.
  // Vi accepterer KUN det event — ellers kunne en hvilken som helst indlogget
  // bruger ramme siden og ændre password uden recovery-flow.
  useEffect(() => {
    // Hvis siden allerede er åbnet via recovery-link, ligger type=recovery i hashen.
    if (typeof window !== "undefined" && window.location.hash.includes("type=recovery")) {
      setReady(true);
    }
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setReady(true);
      }
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      toast.error("Adgangskoden skal være mindst 8 tegn");
      return;
    }
    if (password !== confirm) {
      toast.error("Adgangskoderne stemmer ikke overens");
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      toast.success("Adgangskode opdateret. Log ind med din nye adgangskode.");
      await supabase.auth.signOut();
      navigate({ to: "/login", replace: true });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Kunne ikke nulstille adgangskoden");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm rounded-2xl border border-border/70 bg-card shadow-card p-6">
        <h1 className="text-center text-2xl font-medium tracking-[-0.5px] text-foreground">
          <span>pr</span>
          <span
            aria-hidden="true"
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: "var(--gradient-brand)" }}
          >
            :
          </span>
          <span>cisely</span>
        </h1>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Vælg en ny adgangskode
        </p>

        {!ready ? (
          <div className="mt-6 space-y-3 text-center text-sm text-muted-foreground">
            <p>Klik på linket i mailen for at fortsætte.</p>
            <Link
              to="/login"
              className="inline-block rounded-md font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              ← Gå til login for at bestille et link
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="space-y-1">
              <Label htmlFor="new-password">Ny adgangskode</Label>
              <Input
                id="new-password"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="confirm-password">Bekræft adgangskode</Label>
              <Input
                id="confirm-password"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
              />
            </div>
            <Button type="submit" className="min-h-11 w-full" disabled={loading}>
              {loading ? "Gemmer..." : "Gem ny adgangskode"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
