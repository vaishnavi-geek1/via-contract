"use client"
import StudentsSidebar from "./sidebar/sidebar";
import { usePathname } from "next/navigation";
import StudentsWorkMode from "./sidebar/sidebarWorkMode";
export default function DynamicSidebar(){
    const path=usePathname();

   
    return (
       <>{path=="/intl/dashboard"?<StudentsSidebar/>:<StudentsWorkMode />} </>   
     
    )
}