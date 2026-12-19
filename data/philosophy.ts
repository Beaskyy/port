export interface PhilosophyItem {
  number: string;
  statement: string;
  annotation: string;
}

export const philosophyItems: PhilosophyItem[] = [
  {
    number: "01",
    statement: "Simplicity over unnecessary complexity.",
    annotation:
      "The hardest engineering work is stripping away friction until the interface and codebase feel obvious.",
  },
  {
    number: "02",
    statement: "Architecture should support growth, not slow it down.",
    annotation:
      "Clear boundaries, pragmatic patterns, and deliberate folder structure let teams ship faster next quarter—not just today.",
  },
  {
    number: "03",
    statement: "Performance is part of user experience.",
    annotation:
      "Rendering strategy, bundle discipline, and layout stability shape how trustworthy a product feels from the very first millisecond.",
  },
  {
    number: "04",
    statement: "Reusability should create consistency, not abstraction for its own sake.",
    annotation:
      "Shared components earn their keep when they solve real duplication and preserve clear, readable contracts.",
  },
  {
    number: "05",
    statement: "Accessible interfaces are better interfaces.",
    annotation:
      "Semantic structure, keyboard navigation, and clear visual contrast elevate usability for everyone—not just edge cases.",
  },
];
