import React from "react";
import DashboardLayout from "@/components/DashboardLayout";
import Header from "@/components/Header";
import PlaceholderPage from "@/components/PlaceholderPage";

export default function Analytics(): React.JSX.Element {
  return (
    <DashboardLayout>
      <Header
        title="Analytics"
        description="تحليلات وإحصائيات متقدمة للنشاط والمستخدمين."
      />
      <PlaceholderPage
        title="Analytics"
        description="تحليلات وإحصائيات متقدمة للنشاط والمستخدمين."
        iconKey="analytics"
        hideHeader
      />
    </DashboardLayout>
  );
}
