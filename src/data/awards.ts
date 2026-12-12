/** Competition wins and awards, newest first. Facts hold only what the heading and date line do not already say. */

export type AwardPhoto = {
  src: string;
  alt: string;
  caption: string;
  shape: "landscape" | "portrait";
};

export type AwardCertificate = {
  src: string;
  alt: string;
  label: string;
};

export type AwardFact = { label: string; value: string };

/** The product the team built, shown as its own panel under the award. */
export type AwardProject = {
  name: string;
  description: string;
  stack: string[];
  design: {
    src: string;
    alt: string;
    url: string;
    /** Native pixel size: the frame never scales the export past this. */
    width: number;
    height: number;
    /** Page background colour, fills the frame beside a narrow export. */
    background: string;
  };
  logo?: string;
};

export type Award = {
  id: string;
  /** The recognition itself, highlighted in the heading. */
  title: string;
  /** Where it was given, completing the heading. */
  context: string;
  issuer: string;
  date: string;
  summary: string;
  facts: AwardFact[];
  hero: AwardPhoto;
  /** Public video of the moment in the hero photo, hosted elsewhere. */
  video?: { url: string; label: string };
  photos: AwardPhoto[];
  certificates: AwardCertificate[];
  project?: AwardProject;
  /** The product's own one-line slogan, quoted under its name. */
  tagline?: string;
  storyTitle: string;
};

const IBPAP = "/awards/ibpap-hackit-2026";
const ALLIANCE = "/awards/alliance-bridge-2026";

export const awards: Award[] = [
  {
    id: "ibpap-hackit-2026",
    title: "2nd Place",
    context: "at IBPAP's Can You HackIT? 2026",
    issuer: "IBPAP, IT & Business Process Association of the Philippines",
    date: "August 17, 2026",
    storyTitle: "Tingog",
    tagline: "When the signal dies, your voice doesn't.",
    summary:
      "Team L1GHTBYTE built Tingog, a hardware and software prototype, during IBPAP's hackathon at CIT-U in Cebu and took second place. I pitched the solution on stage to the judges.",
    facts: [
      { label: "Team", value: "L1GHTBYTE" },
      { label: "My role", value: "Pitcher" },
    ],
    hero: {
      src: `${IBPAP}/pitch-tingog.webp`,
      alt: "Jesnar Tindogan pitching Tingog on stage at CIT-U",
      caption: "Pitching Tingog to the judges",
      shape: "landscape",
    },
    video: { url: "https://www.facebook.com/share/v/1ByeuaAzVg/", label: "Watch the pitch on Facebook" },
    photos: [
      {
        src: `${IBPAP}/build-hardware.webp`,
        alt: "Jesnar holding the Tingog hardware prototype during the hackathon",
        caption: "Prototype on the bench",
        shape: "landscape",
      },
      {
        src: `${IBPAP}/team-l1ghtbyte.webp`,
        alt: "The five members of Team L1GHTBYTE posing at their hackathon table in the CIT-U gym",
        caption: "Team L1GHTBYTE",
        shape: "portrait",
      },
      {
        src: `${IBPAP}/build-focus.webp`,
        alt: "Team L1GHTBYTE building at the hackathon table",
        caption: "Heads-down build hours",
        shape: "portrait",
      },
    ],
    certificates: [
      {
        src: `${IBPAP}/cert-achievement.png`,
        alt: "IBPAP Certificate of Achievement for Team L1GHTBYTE, 2nd Place",
        label: "Certificate of Achievement, 2nd Place",
      },
      {
        src: `${IBPAP}/cert-participation.png`,
        alt: "IBPAP Certificate of Participation for Jesnar T. Tindogan",
        label: "Certificate of Participation",
      },
    ],
  },
  {
    id: "alliance-bridge-2026",
    title: "Outstanding Project Manager",
    context: "at Alliance Software's Summer Bridge 2026",
    issuer: "Alliance Software, Inc., 2026 Summer Bridge Training Program",
    date: "July 24, 2026",
    storyTitle: "CraveIt",
    tagline: "Crave it. Order it. Devour it.",
    summary:
      "I was the project manager and a full-stack developer of Branch 0 during Alliance Software's 2026 Summer Bridge internship, where we built CraveIt, a food ordering web app. I was recognized as the outstanding project manager of the program, and Branch 0 received a Certificate of Merit for outstanding performance among the intern teams. At the awarding, I was chosen as CIT-U's intern representative to share my experience of the internship.",
    facts: [
      { label: "Team award", value: "Certificate of Merit" },
      { label: "My role", value: "Project Manager & Full-Stack Developer" },
    ],
    hero: {
      src: `${ALLIANCE}/award-completion.webp`,
      alt: "Jesnar Tindogan receiving his certificate from the Alliance Software team",
      caption: "Receiving the award at Alliance",
      shape: "landscape",
    },
    photos: [
      {
        src: `${ALLIANCE}/team-group-merit.webp`,
        alt: "Branch 0 holding their Certificates of Merit with the Alliance Software team",
        caption: "Branch 0, Certificate of Merit",
        shape: "landscape",
      },
      {
        src: `${ALLIANCE}/presenting.webp`,
        alt: "Jesnar at the podium sharing his internship experience during the Alliance awarding, as CIT-U's intern representative",
        caption: "Sharing my internship experience at the awarding",
        shape: "portrait",
      },
    ],
    certificates: [
      {
        src: `${ALLIANCE}/certificates.webp`,
        alt: "Alliance Certificate of Completion and Certificates of Merit for Jesnar T. Tindogan and Branch 0",
        label: "Completion and Merit certificates",
      },
    ],
    project: {
      name: "CraveIt",
      description:
        "A food ordering web app: customers browse the menu, order, and track delivery, while admins manage menus, orders, payments, reviews, and reports.",
      stack: ["ASP.NET Core MVC", ".NET 10", "C#", "Entity Framework Core", "Tailwind CSS", "Docker", "Render"],
      design: {
        src: `${ALLIANCE}/craveit/landing.webp`,
        alt: "CraveIt landing page design",
        url: "craveit.onrender.com",
        width: 1600,
        height: 5425,
        background: "#fbf8f2",
      },
      logo: `${ALLIANCE}/craveit/logo.png`,
    },
  },
];
