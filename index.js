import dotenv from 'dotenv'
dotenv.config()

import {Client, GatewayIntentBits} from 'discord.js'

//grab permissions
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.DirectMessages,
        GatewayIntentBits.MessageContent
    ],
});

//initialize bot
client.login(process.env.DISCORD_TOKEN);

client.on("messageCreate", async (message) => {
    console.log(message.content)

    //test obj to store api fetch
    let testObj;
    //isolate begginning of message to see if bot was pinged
    const ping = message.content.slice(0,22);
    //check if bot was pinged and that its in the right channel
    if (ping == '<@1413222236852060371>' && message.channel.id == '1082932911189274634'){

        //create the base of the API call
        const baseURL = "https://api.scryfall.com/cards/search?q=";
        //add the text after the ping to the API call
        const finishedURL = baseURL.concat(message.content.slice(23))

        //make the call
        fetch(finishedURL)
            .then(response => response.json())
            .then(data => {
                testObj = data;
                //if more than 5 cards appear, don't print anything. This is to avoid spamming chat
                if (testObj.total_cards > 5) {
                    message.channel.send("Your search perameters gave too many results. Try a different prompt")
                }else{
                    //sift through list of data and send images of cards
                    for (let i = 0; i < testObj.total_cards; i++){
                        message.channel.send(testObj.data[i].image_uris.large);
                    }
                }
            })
            //error catch for api
            .catch(error => {
                console.error('Fetch error: ', error);
                message.channel.send("Your search did not yeild any results");
            })
    }

});