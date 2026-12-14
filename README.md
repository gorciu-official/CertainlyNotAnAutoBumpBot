# CertainlyNotAnAutoBumpBot

Certainly not a Discord selfbot automating Disboard bumps.

Unlike my previous version of an auto-bumper, this one does not have any trouble with finding slash commands, as I used a peak library for that.

It avoids detections using an incredibly smart technique called `sendTyping()`. Yes, that's it! Using this function for some reason makes you self bot far less detectable by Discord. Which is weird as I use Vencord's SilentTyping plugin and have not got banned by Discord. I don't know how their detection system works to be honest, but it's strange.
