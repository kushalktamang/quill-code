import SessionShell from "../_components/layout/sessions-shell";

const dummy = (): void => {};

function Session() {
  return <SessionShell onSubmit={dummy} inputDisabled loading />;
}

export default Session;
