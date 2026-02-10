import React from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PlaceholderPage from "@/components/PlaceholderPage";

export default function Notifications(): React.JSX.Element {
  return (
    <DashboardLayout>
      <PlaceholderPage
        title="Notifications"
        description="إشعارات النظام والتنبيهات."
        iconKey="notifications"
      />
    </DashboardLayout>
  );
}
