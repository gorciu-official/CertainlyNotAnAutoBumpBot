import * as dsc from '@discord-selfbot/core';
import { rand, withSession, sleep } from './lib.ts';

const TOKEN = process.env.DISCORD_TOKEN?.trim() ?? "";

const DISBOARD_ID = '302050872383242240';
const COOLDOWN = 2 * 60 * 60 * 1000; 
const SEC = 1000, MIN = 60 * SEC;

interface ServerConfig {
    name: string;
    channel: string;
}

const servers: ServerConfig[] = [
    { name: "Yet another OS Development server", channel: "1580655150400405711" },
    { name: "JustCord", channel: "1510282342374310049" },
];

const nextAt: number[] = servers.map(() => 0);
const picked = new Set<number>();

async function bump(client: dsc.Client, server: ServerConfig) {
    const c = await client.channels.fetch(server.channel) as dsc.TextBasedChannel;

    await sleep(rand(1, 4) * SEC);
    await c.sendSlash(DISBOARD_ID, 'bump');

    const typings = rand(2, 5);
    for (let i = 0; i < typings; i++) {
        await c.sendTyping();
        await sleep(rand(2, 6) * SEC);
    }

    await c.send([
        `👍 *${server.name}*: **Auto-bumped by me!**`,
        "Your peak server has been bumped on Disboard, I wish you luck ;)",
        "-# Source code for this selfbot coming soon!",
    ].join('\n'));
}

async function main() {
    while (true) {
        if (picked.size >= servers.length) {
            console.log("ahhhhhh guys every server was already picked");
            picked.clear();
        }

        const now = Date.now();
        const pending = servers.map((_, i) => i).filter((i) => !picked.has(i));
        const ready = pending.filter((i) => nextAt[i] <= now);

        if (ready.length === 0) {
            const wait = Math.min(...pending.map((i) => nextAt[i])) - now;
            console.log(`we gotta wait ${Math.round(wait / MIN)} min as no servers are for bumping now...`);
            await sleep(Math.max(wait, 0) + rand(10 * SEC, 90 * SEC));
            continue;
        }

        const idx = ready[rand(0, ready.length - 1)];
        const server = servers[idx];

        console.log(`processing: ${server.name}`);

        try {
            await withSession(TOKEN, (client) => bump(client, server));
            picked.add(idx);
            nextAt[idx] = Date.now() + COOLDOWN + rand(1 * MIN, 12 * MIN);
            console.log(`shall be okay: ${server.name}`);
        } catch (err) {
            console.error(`fuck up: ${server.name}:`, err);
            await sleep(rand(5 * MIN, 15 * MIN)); 
            continue;
        }

        await sleep(rand(3 * MIN, 25 * MIN));
    }
}

main()
