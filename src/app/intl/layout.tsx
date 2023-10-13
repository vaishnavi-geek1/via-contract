import { Metadata } from "next";
import DynamicSidebar from "./_components/dynamicSidebar";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function StudentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
     
        <div className="d-flex studentLayoutBG">
          <DynamicSidebar />

          <div className="w-100 h-100 ">{children}</div>
        </div>
     
    </>
  );
}
