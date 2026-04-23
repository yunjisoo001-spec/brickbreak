"use client";

import Image from "next/image";
import { useState } from "react";
import Game from "@/components/Game";

export default function Home() {
  const [gameStarted, setGameStarted] = useState(false);
  const [playerName, setPlayerName] = useState("");

  const handleStart = () => {
    if (playerName.trim()) {
      setGameStarted(true);
    } else {
      alert("이름을 입력해주세요!");
    }
  };

  if (gameStarted) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center bg-[#004b9b] relative overflow-hidden font-sans">
        <Game playerName={playerName} onGameOver={() => setGameStarted(false)} />
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#004b9b] relative overflow-hidden font-sans selection:bg-blue-300 selection:text-blue-900">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-white rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-300 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      {/* Main Card */}
      <div className="relative z-10 w-full max-w-lg p-8 mx-4">
        <div className="bg-white/10 backdrop-blur-2xl rounded-[40px] border border-white/20 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] p-10 flex flex-col items-center space-y-10 transition-all hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)]">
          
          {/* Header Section */}
          <div className="text-center space-y-3">
            <h1 className="text-5xl font-black tracking-tight text-white drop-shadow-md">
              INU 벽돌깨기
            </h1>
            <p className="text-blue-100/70 text-sm font-medium tracking-[0.2em] uppercase">
              Brick Breaker Game
            </p>
          </div>

          {/* Mascot Section */}
          <div className="relative w-72 h-72 flex items-center justify-center bg-white rounded-full border-4 border-white/20 shadow-[0_0_40px_rgba(255,255,255,0.2)] group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-transparent opacity-50"></div>
            <Image
              src="/mascot.png"
              alt="인천대학교 마스코트 횃불이"
              width={280}
              height={280}
              className="object-contain transform transition-transform duration-500 group-hover:scale-105 z-10"
              priority
            />
          </div>

          {/* Action Section */}
          <div className="w-full space-y-6">
            <div className="space-y-2 group">
              <label htmlFor="name" className="block text-xs font-bold text-blue-200 ml-2 uppercase tracking-widest opacity-70">
                Player Name
              </label>
              <input
                type="text"
                id="name"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="이름을 입력하세요"
                className="w-full h-14 bg-white/5 border-2 border-white/10 rounded-2xl px-6 text-white placeholder:text-blue-200/30 focus:outline-none focus:border-blue-400 focus:bg-white/10 transition-all text-lg font-medium"
              />
            </div>

            <button 
              onClick={handleStart}
              className="w-full h-16 bg-white text-[#004b9b] font-bold text-xl rounded-2xl shadow-[0_8px_20px_-4px_rgba(255,255,255,0.3)] hover:shadow-[0_12px_28px_-6px_rgba(255,255,255,0.4)] hover:-translate-y-1 active:translate-y-0 transition-all duration-300 flex items-center justify-center space-x-2 group"
            >
              <span>게임 시작</span>
              <svg 
                viewBox="0 0 24 24" 
                className="w-6 h-6 fill-current transition-transform group-hover:translate-x-1" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M8 5v14l11-7z"/>
              </svg>
            </button>
          </div>

          {/* Student Info Section */}
          <div className="pt-8 border-t border-white/10 w-full flex flex-col items-center space-y-2">
            <div className="flex flex-wrap justify-center gap-x-6 text-[13px] font-bold text-blue-100/80">
              <span className="flex items-center space-x-1">
                <span className="opacity-50 font-normal">학과:</span>
                <span>문헌정보학과</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="opacity-50 font-normal">학번:</span>
                <span>202600510</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="opacity-50 font-normal">이름:</span>
                <span>윤지수</span>
              </span>
            </div>
            <p className="text-[10px] text-blue-200/40 uppercase tracking-[0.3em] font-bold">
              Incheon National University
            </p>
          </div>
        </div>
      </div>

      {/* Floating particles */}
      <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-blue-300 rounded-full animate-ping opacity-20"></div>
      <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-white rounded-full animate-bounce opacity-10"></div>
    </main>
  );
}
