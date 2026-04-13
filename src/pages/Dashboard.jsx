import { Card, Page, Layout, Text } from "@shopify/polaris";
import { useEffect, useState } from "react";
import authFetch from "../utils/authFetch";

function Dashboard() {
  const [stats, setStats] = useState({ totalPosts: 0, totalMedia: 0 });

  useEffect(() => {
    async function loadStats() {
      const res = await authFetch("/dashboard");
      if (res) setStats(res);
    }
    loadStats();
  }, []);

  return (
    <Page title="Dashboard">
      <Layout>
        <Layout.Section>
          <Card>
            <Text variant="headingMd">Total Posts: {stats.totalPosts}</Text>
            <Text variant="headingMd">Total Media: {stats.totalMedia}</Text>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}

export default Dashboard;