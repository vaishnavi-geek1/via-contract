import Sidebar from "@/components/Sidebar";
import { SidebarContextProvider } from "@/context/SidebarContext";

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <div className="d-flex">
        <SidebarContextProvider>
          <Sidebar />
          <div className="w-100 bg-light">{children}</div>
        </SidebarContextProvider>
      </div>
    </>
  );
};

export default AdminLayout;
