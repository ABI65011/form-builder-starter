import { useSortable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { FormField } from "../types";
type Props = { field: FormField; update: (fn: (f: FormField) => FormField) => void; };
export function SortableField({ field, update }: Props) {
const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: field.id });
const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 };
return (
<div ref={setNodeRef} {...attributes} {...listeners} style={{ ...style, border: "1px solid #ccc", padding: 8, marginBottom: 8 }}>
<input
value={field.label}
onChange={(e) => update((f) => ({ ...f, label: e.target.value }))}
style={{ width: "100%", marginBottom: 4 }}
/>
{field.kind === "select" || field.kind === "radio" ? (
<textarea
value={field.options?.join("\n")}
onChange={(e) => update((f) => ({ ...f, options: e.target.value.split("\n").filter(Boolean) }))}
placeholder="One option per line"
style={{ width: "100%" }}
/>
) : null}
<label>

);
}
