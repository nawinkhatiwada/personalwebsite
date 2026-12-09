/** "Beyond code" — kept short and secondary to the professional story. */
export type Interest = {
  id: "product" | "ai" | "fitness" | "futsal" | "ideas";
  title: string;
  note: string;
};

export const interests: Interest[] = [
  { id: "product", title: "Product & entrepreneurship", note: "Thinking about why something should exist, not only how to build it." },
  { id: "ai", title: "AI & emerging tech", note: "Following what new models make possible, especially on mobile." },
  { id: "fitness", title: "Gym & fitness", note: "Training that keeps the rest of the week in balance." },
  { id: "futsal", title: "Futsal", note: "Fast, tactical, and always a team effort." },
  { id: "ideas", title: "New ideas", note: "A running list of things worth building next." },
];
