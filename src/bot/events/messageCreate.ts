import type { Message, DMChannel } from "discord.js";
import { addJob } from "../../queue/queue.js";

export async function onMessageCreate(message: Message): Promise<void> {
  // Filter out bot messages (includes self-messages) and non-DM channels
  if (message.author.bot) return;
  if (!message.channel.isDMBased()) return;

  // Narrow type to DMChannel (excludes PartialGroupDMChannel)
  const channel = message.channel as DMChannel;

  // Send typing indicator before any other processing
  await channel.sendTyping();

  // Enqueue job — non-blocking, fire and forget
  await addJob({
    userId: message.author.id,
    channelId: channel.id,
    userMessage: message.content,
    attempt: 1,
    requeueCount: 0,
  });
}
