import { useEffect, useState } from "react";
import { createFileRoute, useNavigate, useSearch } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { signUpWithKey } from "@/lib/signup.functions";

const searchSchema = z.object({ key: z.string().optional(), deleted: z.coerce.number().optional() });

export const Route = createFileRoute("/login")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Log ind · pr:cisely" },
      { name: "description", content: "Log ind på pr:cisely." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const { key: signupKey, deleted } = useSearch({ from: "/login" });
  useEffect(() => {
    if (deleted === 1) toast.success("Din konto er slettet");
  }, [deleted]);
  const signUp = useServerFn(signUpWithKey);

  const [accessKey, setAccessKey] = useState(signupKey ?? "");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotLoading, setForgotLoading] = useState(false);

  // Hvis der ligger en nøgle i URL'en, udfyldes feltet automatisk
  useEffect(() => {
    if (signupKey) {
      setAccessKey(signupKey);
      setMode("signup");
    }
  }, [signupKey]);


  // Hvis allerede logget ind, redirect til /
  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session) navigate({ to: "/", replace: true });
    });
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/", replace: true });
    });
    return () => sub.subscription.unsubscribe();
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("Logget ind");
      } else {
        if (!accessKey.trim()) throw new Error("Indtast adgangsnøglen for at oprette en konto.");
        await signUp({ data: { email, password, key: accessKey.trim() } });
        // Log straks ind efter oprettelse
        const { error: signInErr } = await supabase.auth.signInWithPassword({ email, password });
        if (signInErr) throw signInErr;
        toast.success("Konto oprettet");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Noget gik galt";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setForgotLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(forgotEmail, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) throw error;
      toast.success("Tjek din mail for et link til at nulstille adgangskoden.");
      setForgotOpen(false);
      setForgotEmail("");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Kunne ikke sende mail");
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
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
          {mode === "signin" ? "Velkommen tilbage" : "Kom i gang med pr:cisely"}
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="space-y-1">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="password">Adgangskode</Label>
            <Input
              id="password"
              type="password"
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              required
              minLength={mode === "signin" ? 6 : 8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {mode === "signup" && (
            <div className="space-y-1">
              <Label htmlFor="accessKey">Adgangsnøgle</Label>
              <Input
                id="accessKey"
                type="password"
                autoComplete="off"
                required
                maxLength={512}
                value={accessKey}
                onChange={(e) => setAccessKey(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Du får nøglen af en kollega, der allerede bruger pr:cisely.
              </p>
            </div>
          )}
          <Button type="submit" className="min-h-11 w-full" disabled={loading}>
            {loading ? "Vent..." : mode === "signin" ? "Log ind" : "Opret konto"}
          </Button>
        </form>

        {mode === "signin" && (
          <div className="mt-3 text-center text-xs">
            <button
              type="button"
              className="text-muted-foreground underline-offset-2 hover:underline"
              onClick={() => {
                setForgotEmail(email);
                setForgotOpen(true);
              }}
            >
              Glemt adgangskode?
            </button>
          </div>
        )}

        <div className="mt-4 text-center text-xs text-muted-foreground">
            {mode === "signin" ? (
              <button
                type="button"
                className="underline-offset-2 hover:underline"
                onClick={() => setMode("signup")}
              >
                Ingen konto? Opret en
              </button>
            ) : (
              <button
                type="button"
                className="underline-offset-2 hover:underline"
                onClick={() => setMode("signin")}
              >
                Har du allerede en konto? Log ind
              </button>
            )}
        </div>

        <div className="mt-4 text-center text-xs">
          <a href="/privatliv" className="text-muted-foreground underline-offset-2 hover:underline">
            Privatliv og vilkår
          </a>
        </div>
      </div>

      <Dialog open={forgotOpen} onOpenChange={setForgotOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Nulstil adgangskode</DialogTitle>
            <DialogDescription>
              Indtast din e-mail, så sender vi et link til at vælge en ny adgangskode.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleForgot} className="space-y-4">
            <div className="space-y-1">
              <Label htmlFor="forgot-email">E-mail</Label>
              <Input
                id="forgot-email"
                type="email"
                autoComplete="email"
                required
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setForgotOpen(false)}
                disabled={forgotLoading}
                className="min-h-11"
              >
                Annuller
              </Button>
              <Button type="submit" disabled={forgotLoading || !forgotEmail} className="min-h-11">
                {forgotLoading ? "Sender..." : "Send link"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </main>
  );
}
