import { useDraggable } from "@dnd-kit/core";
import { FieldKind } from "../types";
const kinds: FieldKind[] = ["text", "longText", "number", "select", "radio", "checkbox", "date"];
function DraggableTile({ kind }: { kind: FieldKind }) {
const { attributes, listeners, setNodeRef, isDragging } = useDraggable({ id: palette-${kind} });
return (
<div
ref={setNodeRef}
{...listeners}
{...attributes}
style={{
padding: "8px 12px",
border: "1px solid #aaa",
margin: 4,
cursor: "grab",
background: isDragging ? "#eee" : "#fff",
}}
>
{kind}

);
}
export function FieldPalette() {
return (
<div style={{ width: 180, borderRight: "1px solid #ddd", padding: 8 }}>
<h4>
{kinds.map((k) => (
<DraggableTile key={k} kind={k} />
);
}
