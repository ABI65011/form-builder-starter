
import { FormSchema, FormField, FieldKind } from "../types";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { SortableField } from "./SortableField";
import { produce } from "immer";

type Props = { schema: FormSchema; setSchema: (s: FormSchema) => void; };

export function Canvas({ schema, setSchema }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: "canvas" });

  const addField = (kind: FieldKind) => {
    const field: FormField = { id: crypto.randomUUID(), kind, label: `New ${kind}`, required: false };
    setSchema(
      produce(schema, (draft) => {
        draft.fields.push(field);
      })
    );
  };

  return (
    <div ref={setNodeRef} style={{ flex: 1, padding: 16, background: isOver ? "#f6f6f6" : "#fff" }}>
      <input
        value={schema.title}
        onChange={(e) => setSchema({ ...schema, title: e.target.value })}
        style={{ fontSize: 24, border: "none", outline: "none", marginBottom: 16 }}
      />
      <SortableContext items={schema.fields.map((f) => f.id)} strategy={verticalListSortingStrategy}>
        {schema.fields.map((f) => (
          <SortableField key={f.id} field={f} update={(up) => setSchema(produce(schema, (d) => { const i = d.fields.findIndex(x => x.id === f.id); d.fields[i] = up(d.fields[i]); }))} />
        ))}
      </SortableContext>
      <button onClick={() => addField("text")}>+ add text field</button>
    </div>
  );
}
