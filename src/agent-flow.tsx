/* Jazz UI Kit — Agent Flow pack (original implementation).
   Visual language for human-approved AI agent pipelines: dotted canvas,
   dashed connectors, stage pills, agent groups, knowledge, style meters,
   editor timeline, approval card, upload rail, terminal, pause guardrails.
   Dummy data by default. The human decides: Approve/Edit are callbacks,
   nothing auto-publishes. CSS: agent-flow.css (after login-animations.css). */
import React, { useState } from "react";

export type AgentStatus = "done" | "working" | "waiting" | "paused" | "blocked";
export interface SubAgent { name: string; status?: AgentStatus; progress?: number; }
export interface AgentStage { label: string; tone?: string; }

const STATUS_LABEL: Record<AgentStatus, string> = {
  done: "Done", working: "Working", waiting: "Waiting", paused: "Paused", blocked: "Needs you",
};
const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));

/* 173 — AgentFlowCanvas: dotted-grid board with dashed connectors.
   Children are stage cards; connectors are decorative (aria-hidden),
   flow order is conveyed by the ordered list semantics of children. */
export interface AgentFlowCanvasProps {
  title?: string; subtitle?: string; children?: React.ReactNode; className?: string;
}
export function AgentFlowCanvas({ title = "Agent pipeline", subtitle = "Dummy data · human approval at the end", children, className = "" }: AgentFlowCanvasProps) {
  return (
    <section className={`jk-af-canvas ${className}`} aria-label={title}>
      <header className="jk-af-canvas__head">
        <h3>{title}</h3><p>{subtitle}</p>
      </header>
      <svg className="jk-af-canvas__wires" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 100 100">
        <path d="M8 30 C 30 30, 32 62, 52 62 S 78 34, 94 34" fill="none" />
        <path d="M8 78 C 34 78, 40 46, 66 46 S 86 72, 94 72" fill="none" />
      </svg>
      <ol className="jk-af-canvas__grid">{children}</ol>
    </section>
  );
}

/* 174 — StagePill: "02 / 06 · Research" progress pill. */
export interface StagePillProps { step?: number; total?: number; label?: string; active?: boolean; }
export function StagePill({ step = 1, total = 6, label = "Research", active = false }: StagePillProps) {
  const pct = total > 0 ? clamp((step / total) * 100) : 0;
  return (
    <span className={`jk-af-stage${active ? " jk-af-stage--active" : ""}`}
      role="img" aria-label={`Stage ${step} of ${total}: ${label}`}>
      <span className="jk-af-stage__count" aria-hidden="true">
        {String(step).padStart(2, "0")}/{String(total).padStart(2, "0")}
      </span>
      <span aria-hidden="true">{label}</span>
      <span className="jk-af-stage__bar" aria-hidden="true"><span style={{ width: `${pct}%` }} /></span>
    </span>
  );
}

/* 175 — AgentGroupCard: one stage, five sub-agents with status + progress. */
export interface AgentGroupCardProps {
  title?: string; step?: number; total?: number; agents?: SubAgent[]; tone?: string;
}
const DEFAULT_AGENTS: SubAgent[] = [
  { name: "Trend spotter", status: "done", progress: 100 },
  { name: "Source scout", status: "done", progress: 100 },
  { name: "Topic ranker", status: "working", progress: 64 },
  { name: "Fact checker", status: "waiting", progress: 0 },
  { name: "Hook writer", status: "waiting", progress: 0 },
];
export function AgentGroupCard({ title = "Research agents", step = 1, total = 6, agents = DEFAULT_AGENTS, tone }: AgentGroupCardProps) {
  return (
    <li className="jk-af-group" style={tone ? ({ "--jk-af-tone": tone } as React.CSSProperties) : undefined}>
      <div className="jk-af-group__head"><h4>{title}</h4><StagePill step={step} total={total} label={title} /></div>
      <ul className="jk-af-group__list">
        {agents.map((a) => {
          const status = a.status ?? "waiting";
          const pct = clamp(a.progress ?? (status === "done" ? 100 : 0));
          return (
            <li key={a.name} className={`jk-af-agent jk-af-agent--${status}`}>
              <span className="jk-af-agent__dot" aria-hidden="true">{status === "done" ? "✓" : ""}</span>
              <span className="jk-af-agent__name">{a.name}</span>
              <span className="jk-af-agent__status">{STATUS_LABEL[status]}</span>
              <span className="jk-af-agent__bar" role="progressbar" aria-label={`${a.name} progress`}
                aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                <span style={{ width: `${pct}%` }} />
              </span>
            </li>
          );
        })}
      </ul>
    </li>
  );
}

/* 176 — KnowledgePanel: file-path list the agents may read. */
export interface KnowledgePanelProps { title?: string; files?: string[]; }
export function KnowledgePanel({ title = "Knowledge — read only", files = ["/brand-voice", "/offers", "/hooks", "/audience", "/rules", "/approvals"] }: KnowledgePanelProps) {
  return (
    <section className="jk-af-panel" aria-label={title}>
      <h4>{title}</h4>
      <ul className="jk-af-files">{files.map((f) => <li key={f}><code>{f}</code></li>)}</ul>
      <p className="jk-af-note">Agents read these files. They never edit them without approval.</p>
    </section>
  );
}

/* 177 — StyleMeter: tone / pace / length match, text + bar (never colour alone). */
export interface StyleMeterProps { title?: string; meters?: { label: string; value: number }[]; }
export function StyleMeter({ title = "Your style, learned once", meters = [
  { label: "Tone match", value: 92 }, { label: "Pace", value: 85 }, { label: "Word length", value: 78 },
] }: StyleMeterProps) {
  return (
    <section className="jk-af-panel" aria-label={title}>
      <h4>{title}</h4>
      {meters.map((m) => (
        <div className="jk-af-meter" key={m.label}>
          <span>{m.label}</span><strong>{clamp(m.value)}%</strong>
          <span className="jk-af-meter__bar" role="progressbar" aria-label={m.label}
            aria-valuenow={clamp(m.value)} aria-valuemin={0} aria-valuemax={100}>
            <span style={{ width: `${clamp(m.value)}%` }} />
          </span>
        </div>
      ))}
    </section>
  );
}

/* 178 — EditorTimeline: cut / caption / sound tracks with a playhead. */
export interface EditorTimelineProps { title?: string; playhead?: number; tracks?: { label: string; clips: { start: number; width: number; label: string }[] }[]; }
const DEFAULT_TRACKS = [
  { label: "Cut", clips: [{ start: 0, width: 34, label: "Hook" }, { start: 36, width: 40, label: "Demo" }, { start: 78, width: 22, label: "CTA" }] },
  { label: "Caption", clips: [{ start: 2, width: 30, label: "Line 1" }, { start: 38, width: 36, label: "Line 2" }, { start: 80, width: 18, label: "Line 3" }] },
  { label: "Sound", clips: [{ start: 0, width: 100, label: "Music bed" }] },
];
export function EditorTimeline({ title = "Editor timeline", playhead = 42, tracks = DEFAULT_TRACKS }: EditorTimelineProps) {
  return (
    <section className="jk-af-panel jk-af-timeline" aria-label={title}>
      <h4>{title}</h4>
      <div className="jk-af-timeline__body">
        <span className="jk-af-timeline__head" style={{ left: `${clamp(playhead)}%` }} aria-hidden="true" />
        {tracks.map((t) => (
          <div className="jk-af-track" key={t.label}>
            <span className="jk-af-track__label">{t.label}</span>
            <span className="jk-af-track__lane">
              {t.clips.map((c) => (
                <span key={c.label} className="jk-af-clip" title={c.label}
                  style={{ left: `${clamp(c.start)}%`, width: `${clamp(c.width)}%` }}>{c.label}</span>
              ))}
            </span>
          </div>
        ))}
      </div>
      <p className="jk-af-note">Playhead at {clamp(playhead)}% of the draft (dummy data).</p>
    </section>
  );
}

/* 179 — ApprovalCard: the human gate. Approve/Edit are callbacks;
   demo mode announces the choice, it never publishes anything. */
export interface ApprovalCardProps {
  title?: string; summary?: string; onApprove?: () => void; onEdit?: () => void;
  approveLabel?: string; editLabel?: string;
}
export function ApprovalCard({ title = "Reel draft is ready", summary = "Dummy draft · 38 seconds · captions checked. Nothing posts until you approve.",
  onApprove, onEdit, approveLabel = "Approve", editLabel = "Edit" }: ApprovalCardProps) {
  const [choice, setChoice] = useState<"" | "approved" | "edit">("");
  return (
    <section className="jk-af-panel jk-af-approval" aria-label={title}>
      <h4>{title}</h4><p>{summary}</p>
      <div className="jk-af-approval__actions">
        <button type="button" className="jk-button jk-button--primary"
          onClick={() => { setChoice("approved"); onApprove?.(); }}>{approveLabel}</button>
        <button type="button" className="jk-button"
          onClick={() => { setChoice("edit"); onEdit?.(); }}>{editLabel}</button>
      </div>
      <p role="status" aria-live="polite" className="jk-af-note">
        {choice === "approved" ? "Approved in demo — your app decides what happens next."
          : choice === "edit" ? "Sent back for edits. The pipeline pauses here." : "You tap once. Agents never post on their own."}
      </p>
    </section>
  );
}

/* 180 — UploadRail: destination chips with check / waiting states. */
export interface UploadRailProps { title?: string; destinations?: { name: string; status?: AgentStatus }[]; }
export function UploadRail({ title = "Upload rail", destinations = [
  { name: "Instagram", status: "done" }, { name: "YouTube", status: "done" },
  { name: "LinkedIn", status: "working" }, { name: "X", status: "waiting" },
] as { name: string; status?: AgentStatus }[] }: UploadRailProps) {
  return (
    <section className="jk-af-panel" aria-label={title}>
      <h4>{title}</h4>
      <ul className="jk-af-rail">
        {destinations.map((d) => {
          const status = d.status ?? "waiting";
          return (
            <li key={d.name} className={`jk-af-rail__chip jk-af-rail__chip--${status}`}>
              <span aria-hidden="true">{status === "done" ? "✓" : status === "working" ? "…" : "○"}</span>
              {d.name}<span className="jk-sr-only"> — {STATUS_LABEL[status]}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* 181 — StatusTerminal: monospace run log, polite live region off by default. */
export interface StatusTerminalProps { title?: string; lines?: string[]; }
export function StatusTerminal({ title = "Run status", lines = [
  "$ agent-flow run --demo", "✓ research: 5 topics ranked", "✓ script: hook scored 8.4/10",
  "… editor: captions rendering", "⏸ approval: waiting for you",
] }: StatusTerminalProps) {
  return (
    <section className="jk-af-terminal" aria-label={title}>
      <h4>{title}</h4>
      <pre>{lines.join("\n")}</pre>
    </section>
  );
}

/* 182 — PauseGuardrails: conditions that stop the loop and ask the human. */
export interface PauseGuardrailsProps { title?: string; rules?: string[]; }
export function PauseGuardrails({ title = "The loop pauses when…", rules = [
  "You reject a draft", "An angry comment arrives", "A risky claim is detected", "A post suddenly goes viral",
] }: PauseGuardrailsProps) {
  return (
    <section className="jk-af-panel jk-af-guard" aria-label={title}>
      <h4>{title}</h4>
      <ul>{rules.map((r) => <li key={r}><span aria-hidden="true">⏸</span> {r}</li>)}</ul>
      <p className="jk-af-note">Paused means paused — a person reviews before anything continues.</p>
    </section>
  );
}

export const AGENT_FLOW_NAMES = [
  "AgentFlowCanvas", "StagePill", "AgentGroupCard", "KnowledgePanel", "StyleMeter",
  "EditorTimeline", "ApprovalCard", "UploadRail", "StatusTerminal", "PauseGuardrails",
] as const;
