export type FieldKind = "text" | "longText" | "number" | "select" | "radio" | "checkbox" | "date";
export interface FormField {
id: string;
kind: FieldKind;
label: string;
placeholder?: string;
required?: boolean;
options?: string[]; // for select / radio
}
export interface FormSchema {
id: string;
title: string;
fields: FormField[];
}
