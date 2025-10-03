const { WebClient } = require("@slack/web-api");

function isEnglish(text) {
  const japaneseRegex = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/;
  if (japaneseRegex.test(text)) {
    return false;
  }

  const englishWords = /\b(the|is|are|was|were|have|has|had|do|does|did|will|would|can|could|should|may|might|must|shall|a|an|and|or|but|in|on|at|to|for|of|with|by|from|this|that|these|those|we|you|they|it|be|been|being|your|our|their)\b/i;
  if (englishWords.test(text)) {
    return true;
  }

  const alphaCount = (text.match(/[a-zA-Z]/g) || []).length;
  const totalChars = text.replace(/\s/g, "").length;
  return alphaCount > 0 && alphaCount / totalChars > 0.5;
}

async function translateText(text) {
  try {
    const fetch = (await import("node-fetch")).default;

    let cleanText = text.replace(/(\s*<https?:\/\/[^>]+>)+\s*$/g, "").trim();

    if (cleanText.length > 500) {
      cleanText = cleanText.substring(0, 497) + "...";
    }

    const encodedText = encodeURIComponent(cleanText);
    const url = `https://api.mymemory.translated.net/get?q=${encodedText}&langpair=en|ja`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.responseStatus === 200 && data.responseData) {
      return data.responseData.translatedText;
    }

    return null;
  } catch (error) {
    console.error("Translation error:", error);
    return null;
  }
}

module.exports = async (req, res) => {
  try {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
      return res.status(200).end();
    }

    if (req.method !== "POST") {
      return res.status(405).json({ error: "Method not allowed" });
    }

    const body = req.body;

    if (!body) {
      return res.status(400).json({ error: "Request body is required" });
    }

    if (body.type === "url_verification") {
      return res.status(200).json({ challenge: body.challenge });
    }

    if (body.type === "event_callback") {
      const event = body.event;

      if (event.bot_id || event.message?.bot_id) {
        return res.status(200).json({ ok: true });
      }

      if (event.type === "message" && !event.subtype && event.text) {
        const text = event.text;
        const messageTs = event.ts;

        if (isEnglish(text)) {
          try {
            const translatedText = await translateText(text);

            if (translatedText) {
              const slack = new WebClient(process.env.SLACK_BOT_TOKEN);
              await slack.chat.postMessage({
                channel: event.channel,
                thread_ts: messageTs,
                text: translatedText,
                unfurl_links: false,
                unfurl_media: false,
                reply_broadcast: true,
              });
            }
          } catch (error) {
            console.error("Error processing message:", error);
          }
        }
      }

      return res.status(200).json({ ok: true });
    }

    return res.status(400).json({ error: "Invalid request" });
  } catch (error) {
    console.error("Unexpected error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};
