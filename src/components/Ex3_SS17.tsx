import React, { useCallback } from "react";

interface State {
  email: string;
  password: string;
}

export default function Ex3_SS17() {
  const [state, setState] = React.useState<State>({ email: "", password: "" });

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      console.log(state);
    },
    [state]
  );

  const handleEmailChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setState((prev) => ({ ...prev, email: e.target.value }));
    },
    []
  );

  const handPasswordChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setState((prev) => ({ ...prev, password: e.target.value }));
    },
    []
  );
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="email">Email: </label>
        <input
          type="email"
          id="email"
          name="email"
          value={state.email}
          onChange={handleEmailChange}
        />
      </div>
      <div>
        <label htmlFor="password">Password: </label>
        <input
          type="password"
          id="password"
          name="password"
          value={state.password}
          onChange={handPasswordChange}
        />
      </div>
      <button type="submit">Submit</button>
    </form>
  );
}
