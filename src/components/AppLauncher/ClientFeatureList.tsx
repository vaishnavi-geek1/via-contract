import { useGetOrgDetailsQuery } from "@/store/features/api/apiSlice";
import ViaInbound from "@/svg/Product Type=Inbound V2";
import ViaContacts from "@/svg/Product Type=Via Contracts";
import ViaCourses from "@/svg/Product Type=Via Courses";
import ViaGlobal from "@/svg/Product Type=Via Global";
import ViaTravel from "@/svg/Product Type=Via Travel";

export default function ClientFeatureList() {
  const { data: org } = useGetOrgDetailsQuery(null)
  const ClientFeatureListData = [
    {
      icon: <ViaGlobal width="40" height="40" />,
      iconsmall: <ViaGlobal width="24" height="24" />,
      name: "GLOBAL",
    },
    {
      icon: <ViaTravel width="40px" height="40px" />,
      iconsmall: <ViaTravel width="24" height="24" />,
      name: "TRAVEL",
    },
    {
      icon: <ViaInbound width="40px" height="40px" />,
      iconsmall: <ViaInbound width="24" height="24" />,
      name: "INBOUND",
    },
    {
      icon: <ViaCourses width="40px" height="40px" />,
      iconsmall: <ViaCourses width="24" height="24" />,
      name: "COURSES",
    },
    {
      icon: <ViaContacts width="40px" height="40px" />,
      iconsmall: <ViaContacts width="24" height="24" />,
      name: "CONTRACTS",
    },
  ];

  const matchedIcons =
    org?.data?.organizationProducts
      ?.filter((product: any) => product.name !== "SETTINGS")
      .map(
        (item: any) => {
          const matchingIcon = ClientFeatureListData.find(
            (localIcon) => localIcon.name === item.name
          );

          return {
            ...item,
            icon: matchingIcon ? matchingIcon.icon : "",
            iconsmall: matchingIcon ? matchingIcon.iconsmall : "",
          };
        }
      );

  return matchedIcons;
}
