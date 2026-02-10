import React from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PlaceholderPage from "@/components/PlaceholderPage";

export default function Analytics(): React.JSX.Element {
  return (
    <DashboardLayout>
      <PlaceholderPage
        title="Analytics"
        description="تحليلات وإحصائيات متقدمة للنشاط والمستخدمين."
        iconKey="analytics"
      />
    </DashboardLayout>
  );
}
