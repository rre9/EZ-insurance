import React from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PlaceholderPage from "@/components/PlaceholderPage";

export default function Settings(): React.JSX.Element {
  return (
    <DashboardLayout>
      <PlaceholderPage
        title="Settings"
        description="إعدادات التطبيق والتفضيلات."
        iconKey="settings"
      />
    </DashboardLayout>
  );
}
