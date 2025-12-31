"use client";

import { useState } from "react";

export default function Home() {
  const [display, setDisplay] = useState("0");
  const [dark, setDark] = useState(true);

  const append = (v: string) => {
    setDisplay((prev) => (prev === "0" ? v : prev + v));
  };

  const clear = () => setDisplay("0");

  const toggleSign = () => {
    if (display !== "0") {
      setDisplay(display.startsWith("-") ? display.slice(1) : "-" + display);
    }
  };

  const percent = () => {
    const num = Number(display);
    if (!isNaN(num)) setDisplay((num / 100).toString());
  };

  const calculate = () => {
    try {
      setDisplay(safeCalculate(display).toString());
    } catch {
      setDisplay("Error");
    }
  };

  return (
    <>
      <div className={dark ? "bg dark" : "bg light"}>
        <div className="calc">
          <div className="top">
            <div className="screen">{display}</div>
            <button className="mode" onClick={() => setDark(!dark)}>
              {dark ? "🌙" : "☀️"}
            </button>
          </div>

          <div className="grid">
            <button onClick={clear}>AC</button>
            <button onClick={toggleSign}>±</button>
            <button onClick={percent}>%</button>
            <button onClick={() => append("/")}>÷</button>

            {["7", "8", "9", "*", "4", "5", "6", "-", "1", "2", "3", "+"].map(
              (b) => (
                <button key={b} onClick={() => append(b)}>
                  {b}
                </button>
              )
            )}

            <button className="zero" onClick={() => append("0")}>
              0
            </button>
            <button onClick={() => append(".")}>.</button>
            <button className="equal" onClick={calculate}>
              =
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        * {
          box-sizing: border-box;
          font-family: system-ui, sans-serif;
        }

        .bg {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: 0.3s;
        }

        .dark {
          background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
        }

        .light {
          background: linear-gradient(135deg, #fdfbfb, #ebedee);
        }

        .calc {
          width: 100%;
          max-width: 340px;
          padding: 20px;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.18);
          backdrop-filter: blur(12px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
          animation: fade 0.6s ease;
        }

        @keyframes fade {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }

        .screen {
          background: rgba(0, 0, 0, 0.8);
          color: #0f0;
          font-size: 28px;
          padding: 14px;
          border-radius: 12px;
          flex: 1;
          text-align: right;
          margin-right: 10px;
          overflow-x: auto;
        }

        .mode {
          background: none;
          border: none;
          font-size: 22px;
          cursor: pointer;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 10px;
        }

        button {
          padding: 16px;
          font-size: 18px;
          border-radius: 14px;
          border: none;
          cursor: pointer;
          background: rgba(255, 255, 255, 0.9);
          transition: transform 0.15s;
        }

        button:active {
          transform: scale(0.95);
        }

        .equal {
          background: #00c853;
          color: white;
        }

        .zero {
          grid-column: span 2;
        }
      `}</style>
    </>
  );
}

// Safe calculator function without eval
function safeCalculate(expr: string): number {
  const tokens = expr.match(/(\d+\.?\d*|\+|\-|\*|\/)/g);

  if (!tokens || tokens.length === 0) {
    throw new Error("Invalid expression");
  }

  const stack: number[] = [];

  const first = Number(tokens[0]);
  if (Number.isNaN(first)) {
    throw new Error("Invalid number");
  }
  stack.push(first);

  for (let i = 1; i < tokens.length; i += 2) {
    const op = tokens[i];
    const nextToken = tokens[i + 1];
    if (!nextToken) {
      throw new Error("Invalid expression");
    }
    const next = Number(nextToken);
    if (Number.isNaN(next)) {
      throw new Error("Invalid number");
    }

    if (op === "+") stack.push(next);
    else if (op === "-") stack.push(-next);
    else if (op === "*") stack.push(stack.pop()! * next);
    else if (op === "/") stack.push(stack.pop()! / next);
  }

  return stack.reduce((a, b) => a + b, 0);
}
