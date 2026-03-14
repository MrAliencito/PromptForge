import type { esMessages } from "./messages/es";

type LocalizedValue<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends readonly (infer Item)[]
        ? readonly LocalizedValue<Item>[]
        : T extends object
          ? { [Key in keyof T]: LocalizedValue<T[Key]> }
          : T;

export type MessageSchema = LocalizedValue<typeof esMessages>;
