"use client";
import React, { memo } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import { books } from "@/data/books";
import { useProgress } from "@/context/ProgressContext";
import { Check } from "lucide-react";

function BookNodeComponent({ data }: NodeProps) {
  const bookId = data.bookId as string;
  const book = books[bookId];
  const { progress, markBookRead, unmarkBookRead } = useProgress();
  const isRead = progress.readBooks.includes(bookId);
  const isOnPath = progress.currentPath.includes(bookId);

  if (!book) return null;

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    isRead ? unmarkBookRead(bookId) : markBookRead(bookId);
  };

  return (
    <div style={{ width: 170 }} className="group">
      <Handle type="target" id="target-top" position={Position.Top} className="w-1.5 h-1.5 bg-zinc-600 border-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity" />
      <Handle type="target" id="target-left" position={Position.Left} className="w-1.5 h-1.5 bg-zinc-600 border-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div
        onClick={toggle}
        className={`rounded-lg px-3 py-2 border cursor-pointer transition-all duration-200 ${isRead ? "shadow-pulse" : ""}`}
        style={{
          background: isRead ? `${book.color}15` : "#18181b",
          borderColor: isRead ? `${book.color}50` : isOnPath ? "#3b82f640" : "#27272a",
          "--custom-shadow": isRead ? `0 0 10px ${book.color}40` : isOnPath ? "0 0 12px #3b82f620" : "none",
          "--custom-shadow-glow": isRead ? `0 0 24px ${book.color}80` : isOnPath ? "0 0 16px #3b82f640" : "none",
          boxShadow: isOnPath && !isRead ? "0 0 12px #3b82f620" : "none",
        } as React.CSSProperties}
      >
        <div className="flex items-center justify-between gap-1">
          <h3 className="text-[11px] font-semibold text-zinc-100 leading-tight truncate">{book.title}</h3>
          {isRead && <Check size={10} className="text-emerald-400 shrink-0" />}
        </div>
        <p className="text-[9px] text-zinc-500 truncate mt-0.5">{book.author}</p>
      </div>

      <Handle type="source" id="source-bottom" position={Position.Bottom} className="w-1.5 h-1.5 bg-zinc-600 border-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity" />
      <Handle type="source" id="source-right" position={Position.Right} className="w-1.5 h-1.5 bg-zinc-600 border-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}

export const BookNode = memo(BookNodeComponent);
