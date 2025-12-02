
import { useForm } from "react-hook-form";
import { FormSchema } from "../types";

export function Preview({ schema }: { schema: FormSchema }) {
  const { register, handleSubmit } = useForm();
  const onSubmit = (data: any) => fetch("/api/submit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ padding: 32 }}>
      <h2>{schema.title}</h2>
      {schema.fields.map((f) => (
        <div key={f.id} style={{ marginBottom: 12 }}>
          <label>
            {f.label} {f.required && "*"}
          </label>
          {f.kind === "text" && <input {...register(f.id, { required: f.required })} placeholder={f.placeholder} />}
          {f.kind === "longText" && <textarea {...register(f.id, { required: f.required })} placeholder={f.placeholder} rows={3} />}
          {f.kind === "number" && <input type="number" {...register(f.id, { required: f.required })} />}
          {f.kind === "date" && <input type="date" {...register(f.id, { required: f.required })} />}
          {f.kind === "checkbox" && <input type="checkbox" {...register(f.id)} />}
          {f.kind === "select" && (
            <select {...register(f.id, { required: f.required })}>
              {f.options?.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          )}
          {f.kind === "radio" &&
            f.options?.map((o) => (
              <label key={o} style={{ marginRight: 8 }}>
                <input type="radio" value={o} {...register(f.id, { required: f.required })} /> {o}
              </label>
            ))}
        </div>
      ))}
      <button type="submit">Submit</button>
    </form>
  );
}
