/**
 * Events I ran or attended. `sortKey` is YYYYMM and orders newest first;
 * `timeframe` is shown as written, so a bare year like "2025" is fine.
 */

export type EventCategory = "Robotics" | "Cloud" | "Community" | "Design";

export type EventEntry = {
  id: string;
  title: string;
  category: EventCategory;
  timeframe: string;
  sortKey: number; // YYYYMM
  role: string;
  blurb: string;
  /** What the role covered: arenas run or topics taught. Shown after the role. */
  highlights: string[];
  images: string[];
};

export const events: EventEntry[] = [
  {
    id: "robocup-vismin",
    title: "Robotics Summer Cup, Visayas and Mindanao",
    category: "Robotics",
    timeframe: "May 2026",
    sortKey: 202605,
    role: "Facilitator",
    blurb:
      "An inter-region summer cup for players from the Visayas and Mindanao. I ran the line-tracing heats and the RoboHockey arena.",
    highlights: ["Line tracing", "RoboHockey"],
    images: [
      "/events/robocupVisMin1.jpg",
      "/events/robocupVisMin2.jpg",
      "/events/robocupVisMin3.jpg",
    ],
  },
  {
    id: "aws-workshop",
    title: "AWS Cloud Workshop",
    category: "Cloud",
    timeframe: "February 2026",
    sortKey: 202602,
    role: "Participant",
    blurb:
      "A hands-on AWS workshop on storage, serverless compute, and access control.",
    highlights: ["Amazon S3", "AWS Lambda", "IAM policies"],
    images: [
      "/events/aws1.1.jpg",
      "/events/aws1.2.jpg",
      "/events/aws1.3.jpg",
    ],
  },
  {
    id: "roboquest-2",
    title: "RoboQuest 2025",
    category: "Robotics",
    timeframe: "December 2025",
    sortKey: 202512,
    role: "Facilitator",
    blurb:
      "The second RoboQuest, a national robotics competition. We hosted delegates from across the Philippines and ran three arenas back to back.",
    highlights: ["Sumobot", "BoxBot", "RoboHockey"],
    images: ["/events/roboquest2.1.jpg", "/events/roboquest2.2.jpg"],
  },
  {
    id: "gdg",
    title: "Google Developer Group",
    category: "Community",
    timeframe: "2025",
    sortKey: 202506,
    role: "Member",
    blurb:
      "Sessions with the local GDG chapter: meeting other developers, talks on Google's developer platform, and community-led sessions.",
    highlights: [],
    images: ["/events/GDG1.jpg", "/events/GDG2.jpg", "/events/GDG3.jpg"],
  },
  {
    id: "uxph",
    title: "UXPH",
    category: "Design",
    timeframe: "2025",
    sortKey: 202505,
    role: "Participant",
    blurb:
      "UXPH workshops on using AI in design-system work and on writing user stories for product UX.",
    highlights: ["AI for design systems", "UI/UX user stories"],
    images: ["/events/UXPH1.jpg"],
  },
  {
    id: "roboquest-1",
    title: "RoboQuest 2024",
    category: "Robotics",
    timeframe: "December 2024",
    sortKey: 202412,
    role: "Facilitator",
    blurb:
      "The first RoboQuest, a national robotics competition. We welcomed delegates from across the Philippines and ran all three arenas.",
    highlights: ["Sumobot", "BoxBot", "RoboHockey"],
    images: [
      "/events/roboquest1.1.jpg",
      "/events/roboquest1.2.jpg",
      "/events/roboquest1.3.jpg",
    ],
  },
];

export const eventCategories: EventCategory[] = [
  "Robotics",
  "Cloud",
  "Community",
  "Design",
];
