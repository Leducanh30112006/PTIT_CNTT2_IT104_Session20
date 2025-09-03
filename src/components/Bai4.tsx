import React, { useState, useEffect } from "react";
import "./Bai4.css";

export default function Bai4() {
  const [inputValue, setInputValue] = useState<string>("");
  const [inputTitle, setInputTitle] = useState<string>("");

  useEffect(() => {
    if (inputTitle) {
      document.title = inputTitle;
    } else {
      document.title = "Trang mặc định";
    }
  }, [inputTitle]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    setInputTitle(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInputValue("");
  };

  return (
    <div className="bai4">
      <h2>Chào mừng đến với trang của chúng tôi</h2>

      <form onSubmit={handleSubmit}>
        <input
          value={inputValue}
          onChange={handleChange}
          type="text"
          placeholder="Nhập..."
        />
      </form>
      <p>Tiêu đề trang sẽ thay đổi khi bạn nhập vào trường trên</p>
    </div>
  );
}
