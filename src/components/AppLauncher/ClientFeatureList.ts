import { useGetCurrentUserQuery } from "@/store/features/api/apiSlice";

export default function ClientFeatureList() {
  const { data } = useGetCurrentUserQuery(null);

  const ClientFeatureListData = [
    {
      icon: "bi bi-globe2",
      label: "Via Global",
      route: process.env.NEXT_PUBLIC_GLOBAL_ADMIN_URL,
      name: "legacy",
    },
    {
      icon: "bi bi-car-front-fill",
      label: "Via Travel",
      route: process.env.NEXT_PUBLIC_TRAVEL_ADMIN_URL,
      name: "travel_plans",
    },
    {
      icon: "bi bi-box-arrow-in-down",
      label: "Via Inbound",
      route: process.env.NEXT_PUBLIC_INBOUND_ADMIN_URL,
      name: "inbound",
    },
    {
      icon: "bi bi-book-half",
      label: "Via Courses",
      route: process.env.NEXT_PUBLIC_COURSES_ADMIN_URL,
      name: "courses",
    },
    {
      icon: "bi bi-journal-check",
      label: "Via Contracts",
      route: process.env.NEXT_PUBLIC_CONTRACTS_URL,
      name: "contracts",
    },
  ];

  const mappedArray = ClientFeatureListData.map((item) => ({
    ...item,
    hasAccess: data?.client_feature_list[item.name],
  }));
  return mappedArray;
}
