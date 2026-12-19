import { App } from "@slack/bolt";
import { config } from "dotenv";

config();


const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {

    app.event("member_joined_channel", async ({event, say }) => {
        if (event.channel === process.env.CHANNEL_ID){
            await say(`hello <@${event.user}>`)
        }

    });

    app.message('i have a question', async ({ message, say }) => {
        
        await say(`Ask your question`);
    });

    app.event("")

    app.message('my id', async ({ message, say }) => {
        if ('user' in message) {
            await say({ text: `Your ID: ${message.user}` });
        }
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Bot is running');
})();


