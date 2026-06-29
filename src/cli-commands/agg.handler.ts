import { scrapeFeeds } from "../fetch-feed.js";
import process from "process";

export async function handlerAgg(cmdName: string, ...args: string[]) {
  if (args.length !== 1) {
    console.error(
      "Usage: agg <time_between_reqs> (1 second, 1 minute, 1 hour, etc.) ",
    );
    process.exit(1);
  }

  const timeBetweenReqs = parseDuration(args[0]);
  console.log(`Collecting feeds every ${timeBetweenReqs} milliseconds...`);
  scrapeFeeds().catch(handleError);

  const interval = setInterval(() => {
    scrapeFeeds().catch(handleError);
  }, timeBetweenReqs);
  await new Promise<void>((resolve) => {
  process.on("SIGINT", () => {
    console.log("Shutting down feed aggregator...");
    clearInterval(interval);
    resolve();
  });
});
}

function parseDuration(durationStr: string): number {
  const regex = /^(\d+)(ms|s|m|h)$/;
  const match = durationStr.match(regex);

  if (!match) {
    throw new Error(
      "Invalid duration format. Use formats like '1 second', '2 minutes', '3 hours', etc.",
    );
  }

  const value = parseInt(match[1], 10);
  const unit = match[2].toLowerCase();

  switch (unit) {
    case "ms":
      return value;
    case "s":
      return value * 1000;
    case "m":
      return value * 60 * 1000;
    case "h":
      return value * 60 * 60 * 1000;
    default:
      throw new Error("Invalid time unit. Use 'ms', 's', 'm', 'h'.");
  }
}

function handleError(err: unknown) {
  console.error(
    `Error scraping feeds: ${err instanceof Error ? err.message : err}`,
  );
}
