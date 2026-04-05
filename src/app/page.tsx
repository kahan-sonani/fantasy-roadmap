"use client";

import React, { useCallback, useMemo, useState } from "react";
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  MarkerType,
  type Node,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { BookNode } from "@/components/graph/BookNode";
import { GenreNode } from "@/components/graph/GenreNode";
import { ZoneNode } from "@/components/graph/ZoneNode";
import { DecisionEdge } from "@/components/graph/DecisionEdge";
import { initialNodes, initialEdges } from "@/data/graphData";
import { books, subGenres } from "@/data/books";
import { Sidebar } from "@/components/Sidebar";

const nodeTypes = { bookNode: BookNode, genreNode: GenreNode, zoneNode: ZoneNode };
const edgeTypes = { decisionEdge: DecisionEdge };

export default function Home() {
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div className="h-screen w-full relative flex overflow-hidden">
      <Sidebar />

      {/* Main Canvas */}
      <main className="flex-1 relative">
        {/* Header Overlay */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 glass-card px-6 py-3 flex flex-col items-center pointer-events-none">
          <h1 className="text-xl font-bold tracking-tight">Fantasy Roadmap</h1>
          <p className="text-[10px] text-muted tracking-wider uppercase mt-1">Find Your Fantasy Taste</p>
        </div>

        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          minZoom={0.1}
          maxZoom={1.5}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          defaultEdgeOptions={{
            type: "decisionEdge",
            animated: false,
            style: { stroke: "#3f3f46", strokeWidth: 1.5 },
            markerEnd: {
              type: MarkerType.ArrowClosed,
              color: "rgba(124, 91, 245, 0.4)",
              width: 15,
              height: 15,
            },
          }}
        >
          <Background variant={BackgroundVariant.Dots} gap={30} size={1} color="#27272a" />
          <Controls showInteractive={false} className="border-border! shadow-xl!" />
          <MiniMap
            nodeStrokeWidth={3}
            nodeColor={(node) => {
              if (node.type === "genreNode") return "#eab308";
              if (node.type === "zoneNode") return node.data?.color as string || "#27272a";
              return "#71717a";
            }}
            maskColor="rgba(9, 9, 11, 0.8)"
            className="border-border! bg-surface! shadow-xl!"
          />
        </ReactFlow>
      </main>
    </div>
  );
}
