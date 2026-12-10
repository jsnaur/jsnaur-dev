"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { greeting, openingReplies, topics, type TopicId } from "@/data/dialogue";
import { GazePortrait, type Glance } from "./GazePortrait";
import { SpeechBubble } from "./SpeechBubble";

const noSubscribe = () => () => {};
const allTopics = Object.values(topics);

/** The portrait as a conversation: it says a line, the visitor picks a reply. */
export function PortraitChat({ alt, caption }: { alt: string; caption: React.ReactNode }) {
  const [topicId, setTopicId] = useState<TopicId | null>(null);
  const [glance, setGlance] = useState<Glance | null>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const repliesRef = useRef<HTMLUListElement>(null);
  const hour = useSyncExternalStore(
    noSubscribe,
    () => new Date().getHours(),
    () => null,
  );

  const topic = topicId ? topics[topicId] : null;
  const replies = topic ? topic.next : openingReplies;

  const choose = (id: TopicId, e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget.getBoundingClientRect();
    const photo = photoRef.current?.getBoundingClientRect();
    if (photo) {
      const x = (button.left + button.width / 2 - photo.left) / photo.width;
      setGlance((g) => ({
        direction: x < 0.4 ? "down-left" : x > 0.7 ? "down-right" : "down",
        count: (g?.count ?? 0) + 1,
      }));
    }
    setTopicId(id);
    // The pressed button is about to be replaced; keep keyboard users in the list.
    if (e.detail === 0) {
      requestAnimationFrame(() => repliesRef.current?.querySelector("button")?.focus());
    }
  };

  return (
    <div>
      <SpeechBubble text={topic ? topic.answer : greeting(hour)} link={topic?.link} longest={allTopics} />

      <figure className="mx-auto mt-4 max-w-[16.5rem] sm:max-w-[20rem] lg:max-w-[22rem]">
        <div ref={photoRef} className="overflow-hidden rounded-lg border border-ink-700 bg-ink-900">
          <GazePortrait alt={alt} glance={glance} />
        </div>
        {caption}
      </figure>

      <ul ref={repliesRef} aria-label="Ask me something" className="mt-4 flex flex-wrap justify-center gap-2">
        {replies.map((id, i) => (
          <motion.li
            key={`${topicId ?? "opening"}-${id}`}
            initial={topicId ? { opacity: 0, y: 6 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: i * 0.05, ease: [0.23, 1, 0.32, 1] }}
          >
            <button
              type="button"
              onClick={(e) => choose(id, e)}
              className="min-h-11 rounded-full border border-ink-600 px-4 text-[13px] text-paper-200 transition-[border-color,color,transform] duration-150 ease-out hover:border-paper-400 hover:text-paper-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-400 active:scale-[0.97]"
            >
              {topics[id].question}
            </button>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
