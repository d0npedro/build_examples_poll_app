import { Plus, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePollStore } from "@/lib/poll-store";
import { PollComposer } from "./poll-composer";
import { PollMark } from "./poll-mark";
import { PollVote } from "./poll-vote";

export function PollApp() {
  const poll = usePollStore((s) => s.poll);
  const view = usePollStore((s) => s.view);
  const vote = usePollStore((s) => s.vote);
  const resetVotes = usePollStore((s) => s.resetVotes);
  const bumpRandom = usePollStore((s) => s.bumpRandom);
  const openCompose = usePollStore((s) => s.openCompose);
  const cancelCompose = usePollStore((s) => s.cancelCompose);
  const startPoll = usePollStore((s) => s.startPoll);

  return (
    <div className="app-shell flex flex-col">
      <header className="flex items-center justify-between gap-3 px-4 py-4 sm:px-8">
        <div className="flex items-center gap-2.5 text-fg">
          <PollMark className="size-6 text-primary" />
          <span className="font-display text-lg tracking-tight">Quorum</span>
        </div>
        {view === "vote" ? (
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={resetVotes}
              disabled={!poll.votedOptionId}
              aria-label="Reset votes"
            >
              <RotateCcw className="size-4" />
              Reset
            </Button>
            <Button type="button" variant="outline" onClick={openCompose}>
              <Plus className="size-4" />
              New poll
            </Button>
          </div>
        ) : (
          <span className="text-xs tracking-wide text-muted uppercase">
            Composer
          </span>
        )}
      </header>

      <main className="flex flex-1 flex-col px-4 pb-16 pt-4 sm:px-8 sm:pt-10">
        {view === "compose" ? (
          <PollComposer onStart={startPoll} onCancel={cancelCompose} />
        ) : (
          <PollVote poll={poll} onVote={vote} onBump={bumpRandom} />
        )}
      </main>
    </div>
  );
}
