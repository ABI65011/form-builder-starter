import { FormSchema } from "../types";
export function exportJSON(schema: FormSchema) {
const blob = new Blob([JSON.stringify(schema, null, 2)], { type: "application/json" });
const url = URL.createObjectURL(blob);
const a = document.createElement("a");
a.href = url;
a.download = ${schema.title.replace(/\W+/g, "_")}.json;
a.click();
URL.revokeObjectURL(url);
}
export function importJSON(setter: (s: FormSchema) => void) {
const inp = document.createElement("input");
inp.type = "file";
inp.accept = ".json";
inp.onchange = () => {
const file = inp.files?.[0];
if (!file) return;
const reader = new FileReader();
reader.onload = () => setter(JSON.parse(reader.result as string));
reader.readAsText(file);
};
inp.click();
}
