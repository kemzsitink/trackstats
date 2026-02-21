import { NextResponse, type NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import path from "path";
import { promises as fs } from "fs";

// --- Interfaces and Helper Functions from your code ---

interface BloxFruitsData {
    game?: string;
    userid: string;
    discord_id: string;
    note?: string;
    player: string;
    level?: number | string;
    melee?: string;
    race?: string;
    pull_lever?: string;
    swords?: string;
    guns?: string;
    accessories?: string;
    materials?: string;
    devil_fruit?: string;
    fruits?: string;
    awakened?: string | number;
    V4_Status?: string;
    v4_status?: string;
    beli?: number | string;
    fragments?: number | string;
    ts?: number | string;
    [key: string]: any;
}

function count_awakened_keys(raw: string | number | undefined): number {
    if (raw === undefined || raw === null || raw === '') return 0;
    if (typeof raw === 'number' || (typeof raw === 'string' && /^\d+$/.test(raw))) {
        const num = parseInt(String(raw), 10);
        return Math.max(0, Math.min(5, num));
    }
    const s = String(raw).toUpperCase().trim();
    if (s === '') return 0;
    const matches = s.match(/[ZXCVF]/g);
    if (!matches) return 0;
    const unique = new Set(matches);
    return unique.size;
}

function cleanNumericValue(raw: string | number | undefined): number {
    if (raw === undefined || raw === null) return 0;
    const s = String(raw);
    const cleaned = s.replace(/\D/g, '');
    return parseInt(cleaned, 10) || 0;
}

// --- API Handler ---

export async function POST(req: NextRequest) {
    try {
        const data: BloxFruitsData = await req.json();

        // --- Validate game type ---
        if (data.game && data.game.toLowerCase().trim() !== 'bloxfruits') {
            return NextResponse.json({ message: "Game không phải Blox Fruits." }, { status: 400 });
        }

        // --- Clean and process data ---
        const discord_id: string = String(data.discord_id || '').trim();
        const player: string = String(data.player || '').trim();
        const userid: string = String(data.userid || '').trim();

        if (!player || !discord_id || !userid) {
            return NextResponse.json({ message: "Thiếu discord_id, player, hoặc userid!" }, { status: 400 });
        }

        // --- Check if discord user exists in the database ---
        const account = await prisma.account.findUnique({
            where: {
                provider_providerAccountId: {
                    provider: 'discord',
                    providerAccountId: discord_id,
                },
            },
        });

        if (!account) {
            return NextResponse.json({ message: "Người dùng Discord không tồn tại trong cơ sở dữ liệu." }, { status: 404 });
        }

        // --- Prepare cleaned data for saving ---
        const cleanedData = {
            userid,
            discord_id,
            note: String(data.note || '').trim(),
            player,
            level: parseInt(String(data.level || 0), 10),
            melee: String(data.melee || '').trim(),
            race: String(data.race || '').trim(),
            pull_lever: String(data.pull_lever || '').trim(),
            swords: String(data.swords || '').trim(),
            guns: String(data.guns || '').trim(),
            accessories: String(data.accessories || '').trim(),
            materials: String(data.materials || '').trim(),
            devil_fruit: String(data.devil_fruit || '').trim(),
            fruits: String(data.fruits || '').trim(),
            v4_status: String(data.V4_Status || data.v4_status || '').trim(),
            awakened: count_awakened_keys(data.awakened),
            beli: cleanNumericValue(data.beli),
            fragments: cleanNumericValue(data.fragments),
            timestamp: cleanNumericValue(data.ts) || Math.floor(Date.now() / 1000),
        };

        // --- Save data to filesystem ---
        const baseDir = path.join(process.cwd(), 'src', 'components', 'trackstats', 'user-data');
        const userDir = path.join(baseDir, discord_id, 'bloxfruits');
        const filePath = path.join(userDir, `${player}.json`);

        await fs.mkdir(userDir, { recursive: true });
        await fs.writeFile(filePath, JSON.stringify(cleanedData, null, 2));

        console.log(`[BF] Dữ liệu đã được lưu cho player ${player} của discord_id ${discord_id} tại ${filePath}`);

        // Determine if it was an insert or update for the message
        // For filesystem, we just overwrite, so we'll call it "UPDATE"
        return NextResponse.json({ message: "BF UPDATE OK" }, { status: 200 });

    } catch (error) {
        console.error("Lỗi xử lý Blox Fruits data:", error);
        const errorMessage = error instanceof Error ? error.message : String(error);
        return NextResponse.json({ message: `Lỗi Server: ${errorMessage}` }, { status: 500 });
    }
}
