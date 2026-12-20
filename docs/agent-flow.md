# Agent Flow pack (10)

Original visual language for human-approved AI agent pipelines — research,
script, edit, approve, upload — with the human gate as a first-class state.
Dummy data by default; nothing auto-publishes.

## Components

| Component | What it shows |
|---|---|
| `AgentFlowCanvas` | Dotted-grid board, dashed connectors, ordered stage cards |
| `StagePill` | `02/06 · Research` progress pill with bar |
| `AgentGroupCard` | One stage, five sub-agents, status + progress each |
| `KnowledgePanel` | Read-only file-path list agents may read |
| `StyleMeter` | Tone / pace / length match, text + bar |
| `EditorTimeline` | Cut / caption / sound tracks with playhead |
| `ApprovalCard` | Approve / Edit human gate (callbacks, demo announces) |
| `UploadRail` | Destination chips with done / working / waiting states |
| `StatusTerminal` | Monospace run log |
| `PauseGuardrails` | Conditions that stop the loop and ask the human |

## Use

```tsx
import { AgentFlowCanvas, AgentGroupCard, ApprovalCard } from "jazz-ui-kit";
import "jazz-ui-kit/agent-flow.css"; // after login-animations.css

<AgentFlowCanvas>
  <AgentGroupCard title="Research agents" step={1} total={6} />
  <AgentGroupCard title="Script & hooks" step={3} total={6} />
</AgentFlowCanvas>
<ApprovalCard onApprove={publish} onEdit={sendBack} />
```

Vanilla: copy the `jk-af-*` markup from the demo section and load
`src/agent-flow.vanilla.js` for the approval-card demo behaviour.

## Rules

- Status is never colour alone: every state has a text label.
- Approval is a callback — the kit never posts, sends or spends.
- Reduced motion stills connector flow and reveals; reduced transparency
  drops the dotted canvas to a solid surface.
- 48px targets, RTL-safe, works in all 44 themes via `--jk-af-tone`.
