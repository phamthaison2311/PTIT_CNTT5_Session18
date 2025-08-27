import React, { useReducer } from "react";

interface State {
  count: number;
}

type Action = { type: "INCREASE" };

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "INCREASE":
      return { ...state, count: state.count + 1 };
    default:
      return state;
  }
};

export default function Ex1_SS17() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <>
      <p>{state.count}</p>
      <button onClick={() => dispatch({ type: "INCREASE" })}>Increase</button>
    </>
  );
}
