import * as dsc from '@discord-selfbot/core';

export async function withSession<T>(token: string, fn: (c: dsc.Client) => Promise<T>): Promise<T> {
    const client = new dsc.Client();
    await new Promise<void>((resolve, reject) => {
        client.once('ready', () => resolve());
        client.login(token).catch(reject);
    });
    try {
        return await fn(client);
    } finally {
        try { 
            await client.logout(); 
        } catch { 
            // fuck ur stupid errors
        }
    }
}

export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
export const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
