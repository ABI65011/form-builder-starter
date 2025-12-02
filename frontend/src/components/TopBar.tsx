import { FormSchema } from "../types";
import { exportJSON, importJSON } from "../utils/io";
type Props = { schema: FormSchema; setSchema: (s: FormSchema) => void; preview: boolean; setPreview: (v: boolean) => void; };
export function TopBar({ schema, setSchema, preview, setPreview }: Props) {
return (
<div style={{ display: "flex", gap: 8, padding: 8, borderBottom: "1px solid #ddd" }}>
<button onClick={() => setSchema({ id: crypto.randomUUID(), title: "Untitled form", fields: [] })}>New
<button onClick={() => exportJSON(schema)}>Save
<button onClick={() => importJSON(setSchema)}>Load
<button onClick={() => setPreview(!preview)}>{preview ? "Edit" : "Preview"}

);
}

