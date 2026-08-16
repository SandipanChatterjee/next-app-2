import DashboardList from "./_components/DashboardList";

export async function getDashboardData() {
  try {
    const mod = await import("./mockDashboard.json");
    const data = mod?.default ?? mod;
    if (!Array.isArray(data)) {
      console.error("dashboard data is not an array:", data);
      return [];
    }
    return data;
  } catch (err) {
    console.error("Failed to load dashboard data", err);
    return [];
  }
}

export default async function Dashboard() {
  const dashboardData = await getDashboardData();
  return (
    <div style={{ padding: 24 }}>
      <DashboardList data={dashboardData} />
    </div>
  );
}
