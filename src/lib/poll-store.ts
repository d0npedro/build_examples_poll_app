import { create } from "zustand";

export type PollOption = {
  id: string;
  label: string;
  votes: number;
};

export type Poll = {
  id: string;
  question: string;
  options: PollOption[];
  votedOptionId: string | null;
};

export type PollView = "vote" | "compose";

const SAMPLE_POLL: Poll = {
  id: "sample-thursday",
  question: "What wins the evening?",
  options: [
    { id: "film", label: "A film, lights down", votes: 0 },
    { id: "walk", label: "Walking until the streets empty", votes: 0 },
    { id: "table", label: "A table for two, or six", votes: 0 },
    { id: "work", label: "The work you actually meant to finish", votes: 0 },
  ],
  votedOptionId: null,
};

function newId() {
  return crypto.randomUUID();
}

type PollState = {
  poll: Poll;
  view: PollView;
  vote: (optionId: string) => void;
  resetVotes: () => void;
  bumpRandom: () => void;
  openCompose: () => void;
  cancelCompose: () => void;
  startPoll: (question: string, labels: string[]) => void;
};

export const usePollStore = create<PollState>((set, get) => ({
  poll: SAMPLE_POLL,
  view: "vote",

  vote: (optionId) => {
    const { poll } = get();
    if (poll.votedOptionId) return;
    if (!poll.options.some((o) => o.id === optionId)) return;
    set({
      poll: {
        ...poll,
        votedOptionId: optionId,
        options: poll.options.map((o) =>
          o.id === optionId ? { ...o, votes: o.votes + 1 } : o,
        ),
      },
    });
  },

  resetVotes: () => {
    const { poll } = get();
    set({
      poll: {
        ...poll,
        votedOptionId: null,
        options: poll.options.map((o) => ({ ...o, votes: 0 })),
      },
      view: "vote",
    });
  },

  bumpRandom: () => {
    const { poll } = get();
    if (!poll.votedOptionId || poll.options.length === 0) return;
    const pick = poll.options[Math.floor(Math.random() * poll.options.length)];
    if (!pick) return;
    set({
      poll: {
        ...poll,
        options: poll.options.map((o) =>
          o.id === pick.id ? { ...o, votes: o.votes + 1 } : o,
        ),
      },
    });
  },

  openCompose: () => set({ view: "compose" }),

  cancelCompose: () => set({ view: "vote" }),

  startPoll: (question, labels) => {
    const options = labels
      .map((label) => label.trim())
      .filter(Boolean)
      .slice(0, 6)
      .map((label) => ({ id: newId(), label, votes: 0 }));
    if (options.length < 2) return;
    set({
      view: "vote",
      poll: {
        id: newId(),
        question: question.trim(),
        options,
        votedOptionId: null,
      },
    });
  },
}));

export function totalVotes(poll: Poll) {
  return poll.options.reduce((sum, o) => sum + o.votes, 0);
}

export function optionPercents(poll: Poll): Record<string, number> {
  const total = totalVotes(poll);
  if (total === 0) {
    return Object.fromEntries(poll.options.map((o) => [o.id, 0]));
  }
  const raw = poll.options.map((o) => ({
    id: o.id,
    exact: (o.votes / total) * 100,
  }));
  const floored = raw.map((r) => ({ id: r.id, value: Math.floor(r.exact) }));
  let remainder = 100 - floored.reduce((s, r) => s + r.value, 0);
  const order = raw
    .map((r, i) => ({ i, frac: r.exact - Math.floor(r.exact) }))
    .sort((a, b) => b.frac - a.frac);
  for (const item of order) {
    if (remainder <= 0) break;
    const row = floored[item.i];
    if (row) row.value += 1;
    remainder -= 1;
  }
  return Object.fromEntries(floored.map((r) => [r.id, r.value]));
}
