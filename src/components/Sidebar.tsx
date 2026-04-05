"use client";

import React, { useState } from "react";
import { useProgress } from "@/context/ProgressContext";
import { books, subGenres } from "@/data/books";
import {
  BookOpen,
  Trophy,
  Trash2,
  Check,
  X,
  Sparkles,
  Map,
  Compass,
  User,
  RotateCcw,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { initialEdges } from "@/data/graphData";

type TabId = "journey" | "profile" | "books";

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<TabId>("journey");

  const tabs: { id: TabId; label: string; icon: React.ElementType }[] = [
    { id: "journey", label: "Journey", icon: Compass },
    { id: "profile", label: "Profile", icon: User },
    { id: "books", label: "All Books", icon: BookOpen },
  ];

  return (
    <>
      {/* Slim Collapsed Sidebar */}
      <div className="flex flex-col items-center py-3 w-16 h-full border-r border-border bg-surface shrink-0 z-30">
        <div className="flex flex-col gap-3 flex-1 w-full px-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => { setTab(t.id); setOpen(true); }}
              className={`p-3 w-full flex justify-center rounded-xl transition-all ${
                tab === t.id && open ? "bg-accent/15 text-accent" : "text-muted hover:text-foreground hover:bg-surface-alt"
              }`}
              title={t.label}
            >
              <t.icon size={20} />
            </button>
          ))}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="p-3 mt-auto text-muted hover:text-foreground transition-colors"
          title={open ? "Collapse" : "Expand"}
        >
          {open ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>

      {/* Expanded Sidebar Panel */}
      <div
        className={`
          absolute flex flex-col left-16 top-0 h-full z-20 w-[360px]
          bg-[rgba(24,24,27,0.95)] backdrop-blur-xl border-r border-border
          transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${open ? "translate-x-0 shadow-2xl" : "-translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="text-sm font-bold text-foreground">
            {tabs.find((t) => t.id === tab)?.label}
          </h2>
          <button onClick={() => setOpen(false)} className="text-muted hover:text-foreground p-1 transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {tab === "journey" && <JourneyPanel />}
          {tab === "profile" && <ProfilePanel />}
          {tab === "books" && <AllBooksPanel />}
        </div>
      </div>
    </>
  );
}

// === Journey Panel ===
function JourneyPanel() {
  const {
    progress,
    startJourney,
    resetJourney,
    setJourneyNode,
    addToPath,
    markBookRead,
    discoverGenre,
  } = useProgress();

  const currentNode = progress.journeyCurrentNode;
  const currentBook = books[currentNode];
  const currentGenreId = currentNode.startsWith("genre_") ? currentNode.replace("genre_", "") : null;
  const currentGenre = currentGenreId ? subGenres[currentGenreId] : null;

  const choices = initialEdges.filter((e) => e.source === currentNode && e.label);

  const handleChoice = (targetId: string) => {
    addToPath(targetId);
    setJourneyNode(targetId);
    if (currentBook) markBookRead(currentBook.id);
    if (targetId.startsWith("genre_")) {
      discoverGenre(targetId.replace("genre_", ""));
    }
  };

  if (!progress.journeyStarted) {
    return (
      <div className="text-center py-8">
        <div className="w-12 h-12 rounded-xl bg-accent/15 border border-accent/25 flex items-center justify-center mx-auto mb-4">
          <Sparkles size={20} className="text-accent" />
        </div>
        <h2 className="text-lg font-bold mb-2">Begin Your Journey</h2>
        <p className="text-xs text-muted leading-relaxed mb-6">
          Step through the flowchart one decision at a time. Start with{" "}
          <span className="text-foreground font-medium">The Hobbit</span>.
        </p>
        <button
          onClick={startJourney}
          className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent/90 transition-all shadow-lg shadow-accent/25"
        >
          Start Journey
          <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    );
  }

  // Reached genre
  if (currentGenre) {
    return (
      <div className="py-4">
        <div className="flex items-center gap-2 mb-3">
          <Trophy size={16} className="text-gold" />
          <span className="text-xs font-bold uppercase tracking-widest" style={{ color: currentGenre.color }}>
            Genre Discovered!
          </span>
        </div>
        <h2 className="text-xl font-bold mb-2" style={{ color: currentGenre.color }}>
          {currentGenre.name}
        </h2>
        <p className="text-xs text-muted leading-relaxed mb-4">{currentGenre.description}</p>

        <div className="glass-card p-3 mb-4">
          <div className="text-[10px] text-muted uppercase tracking-wider mb-2">Your Path</div>
          <div className="flex flex-wrap gap-1">
            {progress.currentPath.map((nodeId) => {
              const b = books[nodeId];
              if (!b) return null;
              return (
                <span
                  key={nodeId}
                  className="text-[10px] px-1.5 py-0.5 rounded-full"
                  style={{ background: `${b.color}20`, color: b.color, border: `1px solid ${b.color}30` }}
                >
                  {b.title.length > 16 ? b.title.slice(0, 16) + "…" : b.title}
                </span>
              );
            })}
          </div>
        </div>

        {choices.length > 0 &&
          choices.map((edge) => (
            <button
              key={edge.id}
              onClick={() => handleChoice(edge.target)}
              className="w-full mb-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-gold/10 text-gold border border-gold/20 text-xs font-medium hover:bg-gold/20 transition-all"
            >
              {edge.label as string}
              <ArrowRight size={12} />
            </button>
          ))}

        <ConfirmButton
          onClick={resetJourney}
          icon={RotateCcw}
          text="Try Another Path"
          confirmText="Start new path?"
          className="w-full justify-center flex items-center gap-2 px-3 py-2 rounded-lg border border-border text-muted text-xs hover:text-foreground hover:bg-surface-hover transition-all"
        />
      </div>
    );
  }

  // Current book step
  return (
    <div className="py-2">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1 flex-wrap mb-4">
        {progress.currentPath.map((nodeId, i) => {
          const b = books[nodeId];
          if (!b) return null;
          const isCurrent = nodeId === currentNode;
          return (
            <React.Fragment key={nodeId}>
              {i > 0 && <span className="text-muted/30 text-[10px]">→</span>}
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  isCurrent ? "bg-accent/20 text-accent border border-accent/30" : "text-muted/40"
                }`}
              >
                {b.title.length > 14 ? b.title.slice(0, 14) + "…" : b.title}
              </span>
            </React.Fragment>
          );
        })}
      </div>

      {/* Current book */}
      {currentBook && (
        <div className="glass-card p-4 mb-4">
          <div
            className="text-[9px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-full inline-block mb-2"
            style={{ background: `${currentBook.color}25`, color: currentBook.color, border: `1px solid ${currentBook.color}40` }}
          >
            {currentBook.subGenre}
          </div>
          <h2 className="text-base font-bold text-foreground">{currentBook.title}</h2>
          <p className="text-[11px] text-muted mt-0.5">{currentBook.author}</p>
          <p className="text-xs text-muted leading-relaxed mt-2">{currentBook.description}</p>
          {progress.readBooks.includes(currentBook.id) && (
            <div className="mt-2 flex items-center gap-1 text-green-400 text-[10px]">
              <Check size={10} /> Already read!
            </div>
          )}
        </div>
      )}

      {/* Choices */}
      {choices.length > 0 ? (
        <div>
          <h3 className="text-xs font-bold text-foreground mb-2">After reading this, you felt...</h3>
          <div className="space-y-1.5">
            {choices.map((edge) => {
              const targetBook = books[edge.target];
              const targetGenre = edge.target.startsWith("genre_")
                ? subGenres[edge.target.replace("genre_", "")]
                : null;
              return (
                <button
                  key={edge.id}
                  onClick={() => handleChoice(edge.target)}
                  className="w-full glass-card p-3 flex items-center justify-between group text-left hover:border-accent/40 transition-all"
                >
                  <div>
                    <div className="text-xs font-medium text-foreground">&quot;{edge.label as string}&quot;</div>
                    {targetBook && <div className="text-[10px] text-muted">→ {targetBook.title}</div>}
                    {targetGenre && <div className="text-[10px]" style={{ color: targetGenre.color }}>→ {targetGenre.name}</div>}
                  </div>
                  <ArrowRight size={12} className="text-muted group-hover:text-accent shrink-0" />
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="text-center py-4">
          <p className="text-xs text-muted mb-3">End of this path. Try another!</p>
          <ConfirmButton
            onClick={resetJourney}
            icon={RotateCcw}
            text="Explore Another Path"
            confirmText="Start new path?"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-foreground text-xs hover:bg-surface-hover transition-all"
          />
        </div>
      )}

      <ConfirmButton
        onClick={resetJourney}
        text="Reset journey"
        confirmText="Start new path?"
        className="mt-4 text-[10px] text-muted hover:text-foreground transition-colors underline block mx-auto py-1"
      />
    </div>
  );
}

// === Profile Panel ===
function ProfilePanel() {
  const { progress, resetProgress } = useProgress();
  const readBooksList = progress.readBooks.map((id) => books[id]).filter(Boolean);
  const discoveredList = progress.discoveredGenres.map((id) => subGenres[id]).filter(Boolean);
  const totalBooks = Object.keys(books).length;
  const totalGenres = Object.keys(subGenres).length;

  return (
    <div className="py-2">
      {/* Stats */}
      <div className="grid grid-cols-2 gap-2 mb-5">
        <div className="glass-card p-3 text-center">
          <div className="text-xl font-bold text-accent">{readBooksList.length}<span className="text-xs text-muted font-normal">/{totalBooks}</span></div>
          <div className="text-[9px] text-muted uppercase tracking-wider">Books Read</div>
          <div className="mt-1.5 w-full h-1 rounded-full bg-surface overflow-hidden">
            <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${(readBooksList.length / totalBooks) * 100}%` }} />
          </div>
        </div>
        <div className="glass-card p-3 text-center">
          <div className="text-xl font-bold text-gold">{discoveredList.length}<span className="text-xs text-muted font-normal">/{totalGenres}</span></div>
          <div className="text-[9px] text-muted uppercase tracking-wider">Genres Found</div>
          <div className="mt-1.5 w-full h-1 rounded-full bg-surface overflow-hidden">
            <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${(discoveredList.length / totalGenres) * 100}%` }} />
          </div>
        </div>
      </div>

      {/* Discovered Genres */}
      <h3 className="text-xs font-bold text-foreground mb-2 flex items-center gap-1.5">
        <Trophy size={12} className="text-gold" /> Discovered Genres
      </h3>
      {discoveredList.length === 0 ? (
        <p className="text-[10px] text-muted mb-4">None yet. Start your journey!</p>
      ) : (
        <div className="space-y-1.5 mb-4">
          {discoveredList.map((g) => (
            <div key={g.id} className="glass-card p-2.5" style={{ borderColor: `${g.color}30` }}>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: g.color }} />
                <span className="text-[11px] font-bold" style={{ color: g.color }}>{g.name}</span>
              </div>
              <p className="text-[9px] text-muted mt-0.5 leading-relaxed">{g.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Undiscovered */}
      {totalGenres - discoveredList.length > 0 && (
        <div className="mb-5">
          <div className="text-[9px] text-muted mb-1">Still to discover:</div>
          <div className="flex flex-wrap gap-1">
            {Object.values(subGenres)
              .filter((g) => !progress.discoveredGenres.includes(g.id))
              .map((g) => (
                <span key={g.id} className="text-[9px] px-1.5 py-0.5 rounded-full border border-border text-muted/40">
                  {g.name}
                </span>
              ))}
          </div>
        </div>
      )}

      {/* Read books */}
      <h3 className="text-xs font-bold text-foreground mb-2 flex items-center gap-1.5">
        <BookOpen size={12} className="text-accent" /> Books Read
      </h3>
      {readBooksList.length === 0 ? (
        <p className="text-[10px] text-muted mb-4">Click books in the roadmap to mark as read.</p>
      ) : (
        <div className="space-y-1 mb-4">
          {readBooksList.map((b) => (
            <div key={b.id} className="flex items-center gap-2 text-[11px] text-foreground">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: b.color }} />
              <span className="truncate flex-1">{b.title}</span>
              <Check size={10} className="text-green-400 shrink-0" />
            </div>
          ))}
        </div>
      )}

      {/* Reset */}
      <ConfirmButton
        onClick={resetProgress}
        icon={Trash2}
        text="Reset All Progress"
        confirmText="Delete everything?"
        variant="danger"
        className="w-full justify-center flex items-center gap-2 px-3 py-2 rounded-lg border border-red-500/20 text-red-400 text-[10px] hover:bg-red-500/10 transition-all"
      />
    </div>
  );
}

// === All Books Panel ===
function AllBooksPanel() {
  const { progress, markBookRead, unmarkBookRead } = useProgress();
  const allBooks = Object.values(books);
  const [search, setSearch] = useState("");

  const filtered = allBooks.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase()) ||
      b.subGenre.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="py-2">
      <input
        type="text"
        placeholder="Search books..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-3 px-3 py-2 rounded-lg bg-surface border border-border text-xs text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent/40"
      />

      <div className="text-[10px] text-muted mb-2">{filtered.length} books</div>

      <div className="space-y-1">
        {filtered.map((b) => {
          const isRead = progress.readBooks.includes(b.id);
          return (
            <button
              key={b.id}
              onClick={() => (isRead ? unmarkBookRead(b.id) : markBookRead(b.id))}
              className={`w-full glass-card p-2.5 flex items-center gap-2.5 text-left transition-all hover:border-accent/30 ${
                isRead ? "opacity-100" : "opacity-60 hover:opacity-90"
              }`}
            >
              <div
                className="w-1.5 h-8 rounded-full shrink-0"
                style={{ background: isRead ? b.color : `${b.color}40` }}
              />
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-medium text-foreground truncate">{b.title}</div>
                <div className="text-[9px] text-muted truncate">{b.author} · {b.subGenre}</div>
              </div>
              {isRead ? (
                <Check size={12} className="text-green-400 shrink-0" />
              ) : (
                <div className="w-3 h-3 rounded-full border border-border shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// === Utility Components ===
function ConfirmButton({ onClick, icon: Icon, text, confirmText, className, variant = "default" }: any) {
  const [confirming, setConfirming] = useState(false);

  if (confirming) {
    return (
      <div className={`mt-3 flex items-center justify-between gap-1 p-1.5 rounded-lg border ${variant === "danger" ? "border-red-500/20 bg-red-500/5" : "border-border bg-surface-hover"}`}>
        <span className={`text-[10px] pl-2 truncate ${variant === "danger" ? "text-red-500/80" : "text-muted"}`}>{confirmText}</span>
        <div className="flex gap-1 shrink-0">
          <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); setConfirming(false); }} className="px-2 py-1 rounded-md text-[10px] text-muted hover:text-foreground transition-colors cursor-pointer">Cancel</button>
          <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); onClick(); setConfirming(false); }} className={`px-2 py-1 rounded-md text-[10px] font-bold transition-colors cursor-pointer ${variant === "danger" ? "text-red-400 bg-red-500/10 hover:bg-red-500/20" : "text-foreground bg-accent/20 hover:bg-accent/40"}`}>Yes</button>
        </div>
      </div>
    );
  }

  return (
    <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); setConfirming(true); }} className={className}>
      {Icon && <Icon size={12} />} {text}
    </button>
  );
}
