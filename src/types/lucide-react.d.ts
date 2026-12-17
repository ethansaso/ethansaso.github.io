// Limits lucide-react to its `Lucide`-prefixed names, such as `LucideArrowRight`.
// The path needs its `.d.ts` extension because the package's `exports` map adds none.
declare module "lucide-react" {
  export * from "lucide-react/dist/lucide-react.prefixed.d.ts";
}
