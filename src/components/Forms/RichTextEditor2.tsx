"use client";

import { useFormContext, Controller } from "react-hook-form";
import { Editor } from "../blocks/editor-x/editor";
import { cn } from "@/lib/utils";
import { htmlToLexical } from "@/lib/htmlToLexical";
import { lexicalToHtml } from "@/lib/lexicalToHtml";

type TEditorFieldProps = {
  name: string;
  label?: string;
  required?: boolean;
  className?: string; // container class
  labelClassName?: string;
  editorClassName?: string; // editor wrapper class
  placeholder?: string;
};

// Default empty Lexical editor state
const EMPTY_EDITOR_STATE = {
  root: {
    children: [
      {
        children: [],
        direction: null,
        format: "",
        indent: 0,
        type: "paragraph",
        version: 1,
      },
    ],
    direction: null,
    format: "",
    indent: 0,
    type: "root",
    version: 1,
  },
};

const RichTextEditor2 = ({
  name,
  label,
  required,
  className,
  labelClassName,
  editorClassName,
  placeholder,
}: TEditorFieldProps) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      rules={{ required: required ? "This field is required" : false }}
      render={({ field }) => {
        // Parse the value or use empty editor state
        let value;
        try {
          value = field.value
            ? JSON.parse(htmlToLexical(field.value || ""))
            : EMPTY_EDITOR_STATE;
          console.log(field.value);
          // Validate that the parsed value has the required structure
          if (!value?.root || !value.root.type) {
            value = EMPTY_EDITOR_STATE;
          }
        } catch (error) {
          console.error("Error parsing editor value:", error);
          value = EMPTY_EDITOR_STATE;
        }

        return (
          <div className={cn("flex flex-col", className)}>
            {label && (
              <label
                htmlFor={name}
                className={cn("text-sm font-semibold pb-2", labelClassName)}
              >
                {label}
              </label>
            )}

            <div
              className={cn(
                "border rounded p-2 min-h-[100px]",
                editorClassName
              )}
            >
              <Editor
                editorSerializedState={value}
                onSerializedChange={(val) => {
                  console.log(JSON.stringify(val));
                  field.onChange(lexicalToHtml(JSON.stringify(val)));
                }}
              />
            </div>

            {errors?.[name] && (
              <small className="text-red-500 text-sm mt-1">
                {errors?.[name]?.message as string}
              </small>
            )}
          </div>
        );
      }}
    />
  );
};

export default RichTextEditor2;
