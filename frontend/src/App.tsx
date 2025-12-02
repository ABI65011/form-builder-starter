import { useState } from "react";
import { Designer } from "./components/Designer";
import { Preview } from "./components/Preview";
import { TopBar } from "./components/TopBar";
import { FormSchema } from "./types";
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent } from "@dnd-kit/core";
import { arrayMove, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";

const blankSchema = (): FormSchema => ({ id: crypto.randomUUID(), title: "Untitled form", fields: [] });

function App() {
  const [schema, setSchema] = useState<FormSchema>(blankSchema());
  const [preview, setPreview] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  const handleDragStart = (e: DragStartEvent) => setActiveId(e.active.id as string);
  const handleDragEnd = (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over) return;
    if (active.id === over.id) return;
    setSchema((s) => {
      const oldIndex = s.fields.findIndex((f) => f.id === active.id);
      const newIndex = s.fields.findIndex((f) => f.id === over.id);
      return { ...s, fields: arrayMove(s.fields, oldIndex, newIndex) };
    });
  };

  return (
    <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <TopBar schema={schema} setSchema={setSchema} preview={preview} setPreview={setPreview} />
      {preview ? <Preview schema={schema} /> : <Designer schema={schema} setSchema={setSchema} />}
      <DragOverlay>{activeId ? <div className="ghost">Moving field…</div> : null}</DragOverlay>
    </DndContext>
  );
}

export default App;
