import React, {useReducer} from 'react'

interface State {
    gender: string
}

type Action = {type: 'SET_GENDER', payload: string}

const reducer = (state: State, action: Action): State => {
    switch(action.type) {
        case "SET_GENDER":
            return {...state, gender: action.payload}
        default:
            return state
    }
}

export default function Ex6_SS17() {
    const [state, dispatch] = useReducer(reducer, {gender: ''});
  return (
    <>
      <input type="radio" value={"Nam"} onChange={() => dispatch({type: 'SET_GENDER', payload: "Nam"})}/> Nam <br />
      <input type="radio" value={"Nữ"} onChange={() => dispatch({type:'SET_GENDER', payload: "Nữ"})} />Nữ <br />
      <input type="radio" value={"Khác"} onChange={() => dispatch({type: 'SET_GENDER', payload: "Khác"})} /> Khác <br />
      <h2>Giới tính đã chọn: {state.gender}</h2> 
    </>
  )
}
