import type { Metadata } from "next";
import SidebarNav from "./_components/SidebarNav";
import { SidebarContextProvider } from "@/context/SidebarContext";

export const metadata: Metadata = {
  title: "Administrator",
};

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <div className="d-flex">
        <SidebarContextProvider>
          <SidebarNav />
          <div className="w-100 h-100 bg-light">{children}</div>
        </SidebarContextProvider>
      </div>
    </>
  );
};

export default AdminLayout;
