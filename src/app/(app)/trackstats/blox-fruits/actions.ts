"use server";

import { auth } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";
import path from "path";
import { promises as fs } from "fs";

async function getPlayerDataForSession() {
    const session = await auth();
    if (!session?.user?.id) {
        console.log("Action: No session found.");
        return [];
    }

    const userAccount = await prisma.account.findFirst({
        where: { userId: session.user.id, provider: 'discord' }
    });

    if (!userAccount) {
        console.log("Action: Discord account not found for user.");
        return [];
    }

    const discord_id = userAccount.providerAccountId;

    try {
        const userDir = path.join(process.cwd(), 'src', 'components', 'trackstats', 'user-data', discord_id, 'bloxfruits');
        const files = await fs.readdir(userDir);
        const jsonFiles = files.filter(file => file.endsWith('.json'));

        const playersData = [];
        for (const file of jsonFiles) {
            const filePath = path.join(userDir, file);
            const fileContent = await fs.readFile(filePath, 'utf-8');
            try {
                playersData.push(JSON.parse(fileContent));
            } catch (parseError: any) {
                console.error(`Action: Error parsing JSON file ${filePath}. Skipping this file.`);
                // Continue to the next file, skipping the malformed one
            }
        }
        return playersData;
    } catch (error: any) {
        if (error.code === 'ENOENT') {
            return []; // No data yet, not an error
        }
        console.error("Action: Error reading player data:", error);
        return [];
    }
}

export async function getPlayersData() {
    return await getPlayerDataForSession();
}

export async function getDashboardData() {
    const playersData = await getPlayerDataForSession();

    // --- Perform calculations ---
    let totalAccounts = playersData.length;
    let onlineAccounts = 0;
    let totalBeli = 0;
    let totalFragments = 0;
    let highestLevel = 0;
    let totalLevel = 0;
    const uniqueDevilFruits = new Set<string>();
    const nowInSeconds = Math.floor(Date.now() / 1000);
    const fiveMinutesInSeconds = 5 * 60;

    playersData.forEach(player => {
        // Check if online (updated in the last 5 minutes)
        if (player.timestamp && (nowInSeconds - player.timestamp) <= fiveMinutesInSeconds) {
            onlineAccounts++;
        }

        totalBeli += Number(player.beli) || 0;
        totalFragments += Number(player.fragments) || 0;
        highestLevel = Math.max(highestLevel, Number(player.level) || 0);
        totalLevel += Number(player.level) || 0;
        if (player.devil_fruit) {
        uniqueDevilFruits.add(player.devil_fruit);
        }
    });

    const averageLevel = totalAccounts > 0 ? (totalLevel / totalAccounts).toFixed(0) : "0";

    const summaryStatistics = [
        { title: "Online/Accounts", value: `${onlineAccounts} / ${totalAccounts.toLocaleString()}` },
        { title: "Highest Level", value: highestLevel.toLocaleString() },
        { title: "Average Level", value: averageLevel },
        { title: "Total Unique Fruits", value: uniqueDevilFruits.size.toLocaleString() },
        { title: "Total Beli", value: totalBeli.toLocaleString() },
        { title: "Total Fragments", value: totalFragments.toLocaleString() },
        { title: "Bounty & Honor", value: "N/A" },
    ];

    return { summaryStatistics };
}
