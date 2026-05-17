const { Client, GatewayIntentBits } = require("discord.js");
const { joinVoiceChannel } = require("@discordjs/voice");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates
  ]
});

const TOKEN = "";
const GUILD_ID = "1345439250405130300";
const VOICE_CHANNEL_ID = "1474547937085493401";

client.once("ready", () => {
  console.log(`${client.user.tag} شغال`);

  const guild = client.guilds.cache.get(GUILD_ID);

  if (!guild) return console.log("السيرفر غير موجود");

  joinVoiceChannel({
    channelId: "1474547937085493401",
    guildId: "1345439250405130300",
    adapterCreator: guild.voiceAdapterCreator,
    selfDeaf: true,
    selfMute: false
  });

  console.log("دخل الروم الصوتي 🎧 (بدون موسيقى)");
});

client.login(TOKEN);