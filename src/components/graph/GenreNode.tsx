"use client";
import React, { memo } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import { subGenres } from "@/data/books";
import { useProgress } from "@/context/ProgressContext";
import { Trophy } from "lucide-react";

function GenreNodeComponent({ data }: NodeProps) {
  const genreId = data.genreId as string;
  const genre = subGenres[genreId];
  const { progress, discoverGenre } = useProgress();
  const found = progress.discoveredGenres.includes(genreId);
  if (!genre) return null;

  return (
    <div style={{ width: 170 }} className="group">
      <Handle type="target" id="target-top" position={Position.Top} className="w-1.5 h-1.5 bg-yellow-600 border-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity" />
      <Handle type="target" id="target-left" position={Position.Left} className="w-1.5 h-1.5 bg-yellow-600 border-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <button
        onClick={() => discoverGenre(genreId)}
        className={`w-full rounded-lg px-3 py-2 border text-center transition-all ${found ? "shadow-pulse" : ""}`}
        style={{
          background: found ? `${genre.color}15` : "#18181b",
          borderColor: found ? `${genre.color}50` : "#eab30830",
          borderStyle: found ? "solid" : "dashed",
          "--custom-shadow": found ? `0 0 12px ${genre.color}50` : "none",
          "--custom-shadow-glow": found ? `0 0 28px ${genre.color}90` : "none",
        } as React.CSSProperties}
      >
        <div className="flex items-center justify-center gap-1">
          <Trophy size={10} className={found ? "text-yellow-400" : "text-yellow-700"} />
          <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: found ? genre.color : "#71717a" }}>
            {genre.name}
          </span>
        </div>
      </button>

      <Handle type="source" id="source-bottom" position={Position.Bottom} className="w-1.5 h-1.5 bg-yellow-600 border-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity" />
      <Handle type="source" id="source-right" position={Position.Right} className="w-1.5 h-1.5 bg-yellow-600 border-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}

export const GenreNode = memo(GenreNodeComponent);
