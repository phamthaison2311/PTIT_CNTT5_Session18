import React, { useCallback, useState } from "react";

interface State {
  color: string;
}

export default function Ex4_SS17() {
  const [color, setColor] = useState<State>({ color: "black" });

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setColor({ color: e.target.value });
  }, []);

  return (
    <>
      <h2>Màu mà người dùng chọn</h2>
      <input
        type="color"
        name="color"
        value={color.color}
        onChange={handleChange}
      />
      <p>Màu hiển thị</p>
      <div
        style={{ backgroundColor: color.color, width: "200px", height: "200px" }}
      ></div>
    </>
  );
}