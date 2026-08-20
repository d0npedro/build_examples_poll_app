import { useEffect } from "react";
import {
  optionPercents,
  totalVotes,
  type Poll,
} from "@/lib/poll-store";
import { OptionRow } from "./option-row";

type PollVoteProps = {
  poll: Poll;
  onVote: (optionId: string) => void;
  onBump: () => void;
};

export function PollVote({ poll, onVote, onBump }: PollVoteProps) {
  const total = totalVotes(poll);
  const percents = optionPercents(poll);
  const hasVoted = poll.votedOptionId !== null;
  const leadVotes = Math.max(...poll.options.map((o) => o.votes), 0);

  useEffect(() => {
    if (!hasVoted) return;
    const id = window.setInterval(onBump, 1500);
    return () => window.clearInterval(id);
  }, [hasVoted, poll.id, onBump]);

  return (
    <section className="view-enter mx-auto flex w-full max-w-xl flex-col gap-8">
      <header className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <LiveBadge active={hasVoted} />
          <p
            className="text-sm text-muted tabular-nums"
            aria-live="polite"
            aria-atomic="true"
          >
            <span key={total} className="count-tick font-medium text-fg">
              {total}
            </span>
            {total === 1 ? " vote" : " votes"}
          </p>
        </div>
        <h1 className="font-display text-3xl leading-tight tracking-tight text-fg sm:text-4xl">
          {poll.question}
        </h1>
        <p className="text-sm text-muted">
          {hasVoted
            ? "Results are live. One vote each — yours is locked in."
            : "Pick one. Results appear after you vote."}
        </p>
      </header>

      <ul className="stagger-in flex flex-col gap-2" role="list">
        {poll.options.map((option, index) => {
          const selected = poll.votedOptionId === option.id;
          const percent = percents[option.id] ?? 0;
          const isLead = hasVoted && leadVotes > 0 && option.votes === leadVotes;
          return (
            <li key={option.id}>
              <OptionRow
                option={option}
                index={index}
                percent={percent}
                showResults={hasVoted}
                selected={selected}
                disabled={hasVoted}
                isLead={isLead}
                onVote={onVote}
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function LiveBadge({ active }: { active: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium tracking-wide text-muted uppercase"
      aria-label={active ? "Live results" : "Waiting for a vote"}
    >
      <span className="live-dot" data-active={active ? "true" : "false"} />
      {active ? "Live" : "Ready"}
    </span>
  );
}
