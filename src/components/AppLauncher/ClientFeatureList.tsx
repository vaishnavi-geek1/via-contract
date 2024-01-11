import { useGetCurrentUserQuery } from "@/store/features/api/apiSlice";
import ViaInbound from "@/svg/Product Type=Inbound V2";
import ViaContacts from "@/svg/Product Type=Via Contracts";
import ViaCourses from "@/svg/Product Type=Via Courses";
import ViaGlobal from "@/svg/Product Type=Via Global";
import ViaTravel from "@/svg/Product Type=Via Travel";

export default function ClientFeatureList() {
  const { data } = useGetCurrentUserQuery(null);

  const ClientFeatureListData = [
    {
      icon: <ViaGlobal width="40px" height="40px"/>,
      iconsmall:<ViaGlobal width="24" height="24"/>,
      label: "Via Global",
      route: process.env.NEXT_PUBLIC_GLOBAL_ADMIN_URL,
      name: "legacy",
      description: "Office for International Students & Scholars"
    },
    {
      icon: <ViaTravel width="40px" height="40px"/>,
      iconsmall:<ViaTravel width="24" height="24"/>,
      label: "Via Travel",
      route: process.env.NEXT_PUBLIC_TRAVEL_ADMIN_URL,
      name: "travel_plans",
      description: "Create, track and manage solo or group plans."
    },
    {
      icon: <ViaInbound width="40px" height="40px"/>,
      iconsmall:<ViaInbound width="24" height="24"/>,
      label: "Via Inbound",
      route: process.env.NEXT_PUBLIC_INBOUND_ADMIN_URL,
      name: "inbound",
      description: "General help information here."
    },
    {
      icon: <ViaCourses width="40px" height="40px"/>,
      iconsmall:<ViaCourses width="24" height="24"/>,
      label: "Via Courses",
      route: process.env.NEXT_PUBLIC_COURSES_ADMIN_URL,
      name: "courses",
      description: "Review and Process Course Requests Swiftly and Seamlessly"
    },
    {
      icon: <ViaContacts width="40px" height="40px"/>,
      iconsmall:<ViaContacts width="24" height="24"/>,
      label: "Via Contracts",
      route: process.env.NEXT_PUBLIC_CONTRACTS_URL,
      name: "contracts",
      description: ""
    },
  ];

  const mappedArray = ClientFeatureListData.map((item) => ({
    ...item,
    hasAccess: data?.data?.userDetails?.organizationDetails?.organizationProducts[item.name],
  }));
  return mappedArray;
}
