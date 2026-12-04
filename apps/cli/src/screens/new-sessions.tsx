import { useEffect, useMemo, useRef } from "react";
import { useNavigate, useLocation } from "react-router";
import { z } from "zod";

import SessionShell from "../_components/layout/sessions-shell";
import { BotMessage, ErrorMessage, UserMessage } from "../_components/messages";

const newSessionStateSchema = z.object({ message: z.string().min(1) });

const dummy = (): void => {};

function NewSession() {
  const navigate = useNavigate();
  const location = useLocation();
  const hasStartedRef = useRef(false);

  const state = useMemo(() => {
    const parsed = newSessionStateSchema.safeParse(location.state);
    return parsed.success ? parsed.data : null;
  }, [location.state]);

  // Create the session on mount — this screen exists to do this
  useEffect(() => {
    // Guard: if navigated here directly without state, go home
    if (state === null) {
      void navigate("/", { replace: true });
      return;
    }

    if (hasStartedRef.current) return;
    hasStartedRef.current = true;
  }, [state, navigate]);

  if (state?.message !== null) return null;

  return (
    <SessionShell onSubmit={dummy} inputDisabled loading>
      <UserMessage message={state.message} />
      <BotMessage
        content="This is a sample bot response to demonstrate the message layout."
        model="opus-4-6"
      />
      <ErrorMessage message="This is a sample error message." />
    </SessionShell>
  );
}

export default NewSession;
