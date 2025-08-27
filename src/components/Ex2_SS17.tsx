import React, {useMemo} from 'react'

interface State {
    id: number;
    name: string;
    age: number;
}

const users: State[] = [
    {id: 1, name: "Nguyễn Văn A", age: 20},
    {id: 2, name: "Nguyễn Văn B", age: 14},
    {id: 3, name: "Nguyễn Văn C", age: 22},
    {id: 4, name: "Nguyễn Văn D", age: 17},
    {id: 5, name: "Nguyễn Văn E", age: 24},
]

export default function Ex2_SS17() {
    const adults = useMemo(() => {
        return users.filter(u => u.age >= 18)}, []);
  return (
    <>
      <h1>Người dùng trên 18 tuổi</h1>
        <ul>
            {adults.map((u) => (
            <li key={u.id}>
                {u.name} - {u.age}
            </li>
            ))} 
        </ul>
    </>
  )
}
