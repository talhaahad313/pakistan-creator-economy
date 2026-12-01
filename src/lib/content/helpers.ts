/** Small helpers shared by the real-story files. */

/** The watch address of a YouTube video. On a line of its own in an article it becomes a player. */
export const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;

/** A video's own preview image, used as the picture for a story about that video. */
export const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

/** A publication time in Pakistan time. Month is 1 to 12. */
export const when = (year: number, month: number, day: number, hour = 9) =>
  new Date(Date.UTC(year, month - 1, day, hour - 5, 0, 0)).toISOString();

/** The "Who is ..." box that opens a story about a person: a Markdown blockquote. */
export const whoBox = (heading: string, intro: string, links: [label: string, url: string][]) =>
  `> **${heading}**\n>\n> ${intro}\n>\n> Links: ${links.map(([label, url]) => `[${label}](${url})`).join(" · ")}`;
