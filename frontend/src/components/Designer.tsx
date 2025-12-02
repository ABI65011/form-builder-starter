import { FormSchema } from "../types";
import { FieldPalette } from "./FieldPalette";
import { Canvas } from "./Canvas";

type Props = { schema: FormSchema; setSchema: (s: FormSchema) => void; };

export function Designer({ schema, setSchema }: Props) {
  return (
    <div style={{ display: "flex", flex: 1 }}>
      <FieldPalette />
      <Canvas schema={schema} setSchema={setSchema} />
    </div>
  );
}
