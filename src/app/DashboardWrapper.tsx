import React from "react";
import '@/app/(components)/Navbar'
import Navbar from "@/app/(components)/Navbar";
import Sidebar from "@/app/(components)/Sidebar";

const DashboardWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen w-full bg-gray-50 text-gray-900">
      <Sidebar/>
      <main className="w-full dark:bg-dark-bg flex flex-col bg-gray-50 md:pl-64">
        <Navbar/>
        {children}
      </main>
    </div>
  );
};

export default DashboardWrapper;
