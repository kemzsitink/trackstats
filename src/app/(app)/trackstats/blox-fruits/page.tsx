import BloxFruitsDashboard from "@/components/trackstats/blox-fruits/BloxFruits";
import { auth } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { getDashboardData, getPlayersData } from "./actions";

export default async function BloxFruitsPage() {
    const session = await auth();
    if (!session) {
        redirect("/login");
    }

    // Call Server Actions directly
    const dashboardData = await getDashboardData();
    const playersData = await getPlayersData();

    return <BloxFruitsDashboard dashboardData={dashboardData} players={playersData} loading={false} />;
}
