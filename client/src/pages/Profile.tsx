import React from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PlaceholderPage from "@/components/PlaceholderPage";

export default function Profile(): React.JSX.Element {
  return (
    <DashboardLayout>
      <PlaceholderPage
        title="Profile"
        description="إدارة الملف الشخصي وإعدادات الحساب."
        iconKey="profile"
      />
    </DashboardLayout>
  );
}
