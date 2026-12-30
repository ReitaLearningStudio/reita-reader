import { useState, type FormEvent } from "react";
import { buttonClass, textLinkClass } from "@/components/brand";
import { TextField } from "@/components/studio/fields";
import { supabase } from "@/integrations/supabase/client";
import { STUDIO_EMAIL } from "@/lib/studio";

/* Emailed links may only open addresses the sign-in service allows, and the Netlify domain is not one
   of them, so a link requested there opens the Studio on the Lovable address. The account is shared. */
const LOVABLE_STUDIO = "https://reita-reading-studio.lovable.app/studio";
const linkTarget = () =>
  window.location.hostname.endsWith(".lovable.app")
    ? `${window.location.origin}/studio`
    : LOVABLE_STUDIO;

export function SignIn({ linkFailed = false }: { linkFailed?: boolean }) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [problem, setProblem] = useState(
    linkFailed ? "That email link has expired or was already used. Ask for a new one below." : "",
  );

  const run = async (work: () => Promise<void>) => {
    setBusy(true);
    setMessage("");
    setProblem("");
    try {
      await work();
    } catch {
      setProblem("We couldn't connect. Check your internet and try again.");
    } finally {
      setBusy(false);
    }
  };

  const signIn = (event: FormEvent) => {
    event.preventDefault();
    void run(async () => {
      const { error } = await supabase.auth.signInWithPassword({ email: STUDIO_EMAIL, password });
      if (error)
        setProblem("That password didn't work. If this is your first visit, use the email link below.");
    });
  };

  /* The emailed link proves who owns the address, for a first visit and a forgotten password alike. */
  const sendLink = () =>
    run(async () => {
      const { error } = await supabase.auth.resetPasswordForEmail(STUDIO_EMAIL, {
        redirectTo: linkTarget(),
      });
      if (error) setProblem("The email wasn't sent. Wait a few minutes, then try again.");
      else
        setMessage(
          `We sent a link to ${STUDIO_EMAIL}. Open it to choose your password. Check Spam if you can't see it.`,
        );
    });

  return (
    <form onSubmit={signIn} className="grid max-w-md gap-5">
      <p className="text-lg text-body">
        This private page is for <strong className="text-navy">{STUDIO_EMAIL}</strong> only.
      </p>
      <input type="hidden" name="username" value={STUDIO_EMAIL} autoComplete="username" />
      <TextField
        label="Password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={setPassword}
      />
      <button
        type="submit"
        disabled={busy || !password}
        className={buttonClass("navy", "disabled:opacity-60")}
      >
        Sign In
      </button>
      <div className="border-t border-rule pt-4">
        <p className="text-body">First visit, or forgotten your password?</p>
        <button
          type="button"
          disabled={busy}
          onClick={() => void sendLink()}
          className={textLinkClass()}
        >
          Email me a link to set my password
        </button>
      </div>
      <div aria-live="polite" className="font-semibold text-navy">
        {message}
        {problem ? <p className="text-destructive">{problem}</p> : null}
      </div>
    </form>
  );
}

/* With onSaved, the visitor came from an emailed link and has no current password to give. */
export function PasswordForm({ onSaved }: { onSaved?: () => void }) {
  const [current, setCurrent] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const save = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.updateUser(
      onSaved ? { password } : { password, current_password: current },
    );
    setBusy(false);
    if (!error) {
      setPassword("");
      setCurrent("");
      onSaved?.();
    }
    setMessage(
      error
        ? error.code === "weak_password"
          ? "Choose a stronger password: longer, and not one used elsewhere."
          : error.code === "same_password"
            ? "That is already your password."
            : onSaved
              ? "The password didn't save. Sign out, ask for a new email link and try again."
              : "The password didn't save. Check your current password, or sign out and use the email link."
        : "Password saved. Use it next time you sign in.",
    );
  };

  return (
    <form onSubmit={save} className="grid max-w-md gap-4">
      {onSaved ? null : (
        <TextField
          label="Current password"
          type="password"
          autoComplete="current-password"
          value={current}
          onChange={setCurrent}
        />
      )}
      <TextField
        label="New password"
        type="password"
        autoComplete="new-password"
        hint="At least 8 characters."
        value={password}
        onChange={setPassword}
      />
      <button
        type="submit"
        disabled={busy || password.length < 8 || (!onSaved && !current)}
        className={buttonClass("navy", "disabled:opacity-60")}
      >
        Save Password
      </button>
      <p aria-live="polite" className="font-semibold text-navy">
        {message}
      </p>
    </form>
  );
}
