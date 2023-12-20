import { useGetCurrentUserQuery } from "@/store/features/api/apiSlice";

export default function ClientFeatureList() {
  const { data } = useGetCurrentUserQuery(null);

  const ClientFeatureListData = [
    {
      icon: "bi bi-globe2",
      label: "Via Global",
      route: process.env.NEXT_PUBLIC_GLOBAL_ADMIN_URL,
      name: "legacy",
      description: "Office for International Students & Scholars"
    },
    {
      icon: "bi bi-car-front-fill",
      label: "Via Travel",
      route: process.env.NEXT_PUBLIC_TRAVEL_ADMIN_URL,
      name: "travel_plans",
      description: "Create, track and manage solo or group plans."
    },
    {
      icon: "bi bi-box-arrow-in-down",
      label: "Via Inbound",
      route: process.env.NEXT_PUBLIC_INBOUND_ADMIN_URL,
      name: "inbound",
      description: "General help information here."
    },
    {
      icon: "bi bi-book-half",
      label: "Via Courses",
      route: process.env.NEXT_PUBLIC_COURSES_ADMIN_URL,
      name: "courses",
      description: "Review and Process Course Requests Swiftly and Seamlessly"
    },
    {
      icon: "bi bi-journal-check",
      label: "Via Contracts",
      route: process.env.NEXT_PUBLIC_CONTRACTS_URL,
      name: "contracts",
      description: ""
    },
  ];

  const mappedArray = ClientFeatureListData.map((item) => ({
    ...item,
    hasAccess: data?.client_feature_list[item.name],
  }));
  return mappedArray;
}
