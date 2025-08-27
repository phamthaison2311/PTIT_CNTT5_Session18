import React, { useReducer } from "react";

interface State {
  inputText: string;
}

type Action = { type: "SET_INPUT_TEXT"; payload: string };

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_INPUT_TEXT":
      return { ...state, inputText: action.payload };
    default:
      return state;
  }
};

export default function Ex5_SS17() {
  const [state, dispatch] = useReducer(reducer, { inputText: "" });
  const { inputText } = state;
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: "SET_INPUT_TEXT", payload: e.target.value });
  };
  return (
    <>
      <h1>{inputText}</h1>
      <input type="text" value={inputText} onChange={handleChange} />
    </>
  );
}
