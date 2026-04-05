"use client";
import React, { memo } from "react";
import type { NodeProps } from "@xyflow/react";

function ZoneNodeComponent({ data }: NodeProps) {
  const label = data.label as string;
  const color = (data.color as string) || "#3b82f6";
  const w = (data.w as number) || 240;
  const h = (data.h as number) || 200;

  return (
    <div
      style={{
        width: w,
        height: h,
        background: `${color}08`,
        border: `1px solid ${color}20`,
        borderRadius: 12,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 8,
          left: 10,
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: `${color}`,
          opacity: 0.7,
        }}
      >
        {label}
      </div>
    </div>
  );
}

export const ZoneNode = memo(ZoneNodeComponent);
