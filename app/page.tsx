"use client";

import { useState, useEffect } from "react";

// ↓↓↓ ここをあなたのRenderのURLに書き換えてください！ (最後スラッシュなし)
const API_URL = "https://ai-staff-api.onrender.com"; 
//
// 変更後（ローカルテスト用）
//const API_URL = "http://localhost:8000";

export default function AdminPage() {
  const [manualText, setManualText] = useState("");
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // 画面が開いたときに、現在のマニュアルを取得
  useEffect(() => {
    fetch(`${API_URL}/get-manual`)
      .then((res) => res.json())
      .then((data) => setManualText(data.text))
      .catch((err) => console.error(err));
  }, []);

  // 「保存」ボタンを押したときの処理
  const handleSave = async () => {
    setIsLoading(true);
    setStatus("更新中...");

    try {
      const res = await fetch(`${API_URL}/update-manual`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: manualText }),
      });

      if (res.ok) {
        setStatus("✅ 更新完了！今すぐAIに反映されました。");
      } else {
        setStatus("❌ エラーが発生しました。");
      }
    } catch (error) {
      console.error(error);
      setStatus("❌ 通信エラー");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "800px", margin: "0 auto", fontFamily: "sans-serif" }}>
      <h1 style={{ marginBottom: "20px" }}>AI Staff 管理画面</h1>
      
      <p style={{ marginBottom: "10px", color: "#666" }}>
        AIに学習させたいマニュアルテキストを入力してください。
      </p>

      <textarea
        value={manualText}
        onChange={(e) => setManualText(e.target.value)}
        style={{
          width: "100%",
          height: "400px",
          padding: "15px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "16px",
          lineHeight: "1.6",
          marginBottom: "20px",
        }}
      />

      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <button
          onClick={handleSave}
          disabled={isLoading}
          style={{
            padding: "12px 30px",
            backgroundColor: isLoading ? "#ccc" : "#0070f3",
            color: "white",
            border: "none",
            borderRadius: "5px",
            fontSize: "16px",
            cursor: isLoading ? "not-allowed" : "pointer",
            fontWeight: "bold",
          }}
        >
          {isLoading ? "処理中..." : "AIを更新する"}
        </button>
        
        <span style={{ fontWeight: "bold", color: status.includes("❌") ? "red" : "green" }}>
          {status}
        </span>
      </div>
    </div>
  );
}