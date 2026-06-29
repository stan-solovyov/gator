import { XMLParser } from "fast-xml-parser";
import { getNextFeedToFetch, markFeedFetched } from "./lib/db/queries/feeds.js";
import { createPost } from "./lib/db/queries/posts.js";

type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

export async function fetchFeed(feedURL: string): Promise<RSSFeed> {
    const response = await fetch(feedURL, {
        method: "GET",
        headers: {
            "Accept": "application/rss+xml",
            "User-Agent": "gator",
        },
    });
    const parser = new XMLParser({
        processEntities: false,
        maxNestedTags: 10000,
    });
    
    const parsedData: RSSFeed = parser.parse(await response.text())["rss"];
    if (parsedData.channel === null) {
        process.exit(1);
    }

    if (!parsedData.channel.title || !parsedData.channel.link || !parsedData.channel.description) {
        process.exit(1);
    }

    const items = parsedData.channel.item;
    if (!items || !Array.isArray(items)) {
        process.exit(1);
    }

    const result: RSSItem[] = [];
    for (const item of items) {
        const { title, link, description, pubDate } = item;
        if (!title || !link || !description || !pubDate) {
            continue;
        }
        result.push({ title, link, description, pubDate });
    }

    return { channel: { ...parsedData.channel, item: result } };
}

export async function scrapeFeeds(): Promise<void> {
     const feed = await getNextFeedToFetch();
     const fetchedFeed = await fetchFeed(feed.url);
     await markFeedFetched(feed.id);
     for (const item of fetchedFeed.channel.item) {
        await createPost(item.title, item.link, feed.id, new Date(item.pubDate), item.description);
     }
}