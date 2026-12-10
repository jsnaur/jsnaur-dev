import { profile } from "./portfolio";

/**
 * What the speech bubble on the home page says. These lines are in the owner's
 * voice and were approved by them, so add no claim here that they haven't made.
 */
export type TopicId = "building" | "law" | "work" | "awards" | "teams";

export type Topic = {
  /** The reply button the visitor taps. */
  question: string;
  answer: string;
  link: { label: string; href: string };
  /** Replies offered after this answer. */
  next: TopicId[];
};

export const openingReplies: TopicId[] = ["building", "law", "work"];

/** `hour` is the visitor's local hour, or null before it is known. */
export function greeting(hour: number | null) {
  const hello =
    hour === null ? "Hi" : hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  return `${hello}! I'm Jesnar. What do you want to know?`;
}

export const topics: Record<TopicId, Topic> = {
  building: {
    question: "What are you building?",
    answer: "I'm maintaining and improving TaraCSE and Getsmo.",
    link: { label: "See projects", href: "/projects" },
    next: ["awards", "law", "work"],
  },
  law: {
    question: "Why law school?",
    answer: "It's been my dream since I was a kid. I took Computer Engineering first, but the destination hasn't changed.",
    link: { label: "Read the story", href: "/about" },
    next: ["building", "teams", "work"],
  },
  work: {
    question: "Can we work together?",
    answer: "Yes. I'm open to partnerships, software and AI engineering roles, and other work that fits.",
    link: { label: "Email me", href: `mailto:${profile.email}` },
    next: ["building", "teams", "awards"],
  },
  awards: {
    question: "Won anything?",
    answer: "My team took 2nd place at IBPAP's Can You HackIT? 2026. I did the pitch on stage.",
    link: { label: "See awards", href: "/awards" },
    next: ["teams", "building", "work"],
  },
  teams: {
    question: "Do you lead teams?",
    answer: "I do, and I write the code too. I was named Outstanding Project Manager at Alliance Software's Summer Bridge 2026.",
    link: { label: "See leadership", href: "/leadership" },
    next: ["awards", "law", "work"],
  },
};
