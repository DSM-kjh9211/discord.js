import { Client, Events, GatewayIntentBits } from "discord.js";
import { configDotenv } from "dotenv";
configDotenv({path:".env"});

const client = new Client({
    intents:[
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once(Events.ClientReady,(readyClient)=>{
    console.log(`${readyClient.user.displayName}이/가 준비되었습니다.`);
});

client.on(Events.MessageCreate,async (message) => {
   if (message.author.bot) return;
   if (message.content === "!ping") message.reply("Pong!"); 
});

client.login(process.env.TOKEN);