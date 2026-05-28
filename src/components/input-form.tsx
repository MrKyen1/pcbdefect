import { Input } from "./ui/input";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { FieldPath, FieldValues, UseControllerProps } from "react-hook-form";
import { cn } from "@/lib/utils";

type TextInputProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> = {
  label?: string;
  type?: string;
  placeholder?: string;
  width?: string;
  disabled?: boolean;
  background?: string;
  notTyping?: boolean;
} & UseControllerProps<TFieldValues, TName>;

export default function InputForm<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
>({
  control,
  name,
  label,
  type,
  placeholder,
  width,
  disabled,
  background,
  notTyping,
}: TextInputProps<TFieldValues, TName>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        return (
          <FormItem className="flex flex-col space-y-2">
            {label && <FormLabel className="font-medium">{label}</FormLabel>}
            <FormControl>
              <Input
                type={type || "text"}
                autoComplete="off"
                spellCheck="false"
                placeholder={placeholder || ""}
                style={{ width: `${width}` }}
                disabled={disabled ?? false}
                className={cn(
                  "w-[26rem] disabled:bg-accent disabled:opacity-100 2xl:w-[20rem]",
                  background,
                )}
                onKeyDown={(e) => {
                  if (!notTyping) return;
                  e.preventDefault();
                }}
                {...field}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
}
