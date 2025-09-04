
require('dotenv').config()
const { Client, GatewayIntentBits } = require('discord.js')
const {GoogleGenAI} = require('@google/genai')

const client = new Client({
    intents: [
        // guilds mane server er bishoye information AI er jana thake j server name ki, koto member ache ETC
        GatewayIntentBits.Guilds,
        // guildsMessage mane server a joto message asbe ta AI janbe j kono/ki ki message asbe
        GatewayIntentBits.GuildMessages,
        //messageContent er madhome server a jei message asche sei message er vitore content ki seta jante MessageContent use kora hoy
        GatewayIntentBits.MessageContent
    ]
})

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_API_KEY
})




async function generateContent(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });
   return response.text;
}




client.once("ready", () => {
    console.log('Bot is ready')
})

// servre a jei message sent hobe ba asbe seta take log kora holo
client.on('messageCreate', async (message) => {
    const isBot = message.author.bot
    if(isBot) return

    const content = await generateContent(message.content);
    if(content){
        message.reply(content)
    }
    
})



client.login(process.env.DISCORD_BOT_TOKEN)