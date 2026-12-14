import express from "express";
import { middleware, Client } from "@line/bot-sdk";
import dotenv from "dotenv";

dotenv.config();

const config = {
  channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN,
  channelSecret: process.env.CHANNEL_SECRET,
};

const app = express();
const client = new Client(config);

app.post("/webhook", middleware(config), async (req, res) => {
  console.log("進入");
  Promise.all(req.body.events.map(handleEvent))
    .then(() => res.status(200).end())
    .catch((err) => {
      console.error(err);
      res.status(500).end();
    });
});

async function handleEvent(event) {
  if (event.type !== "message" || event.message.type !== "text") {
    return;
  }
  if (event.message.text.trim() !== "/myid") {
    return;
  }

  const userId = event.source?.userId;
  const text = userId ? `你的 LINE User ID：${userId}` : "無法取得你的 LINE User ID";
  await client.replyMessage(event.replyToken, [{ type: "text", text }]);
}

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`LINE Bot is running on port ${port}`);
});
