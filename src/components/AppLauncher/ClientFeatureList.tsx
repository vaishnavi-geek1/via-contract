import { useGetOrgDetailsQuery } from "@/store/features/api/apiSlice";
import ViaInbound from "@/svg/Product Type=Inbound V2";
import ViaContacts from "@/svg/Product Type=Via Contracts";
import ViaCourses from "@/svg/Product Type=Via Courses";
import ViaGlobal from "@/svg/Product Type=Via Global";
import ViaTravel from "@/svg/Product Type=Via Travel";

export default function ClientFeatureList() {
  const { data: org } = useGetOrgDetailsQuery(null);
  const ClientFeatureListData = [
    {
      icon: <ViaGlobal width="40" height="40" />,
      iconsmall: <ViaGlobal width="24" height="24" />,
      iconlarge: <ViaGlobal width="60" height="60" />,
      iconDisabled: <ViaGlobal width="40" height="40" disabled />,
      iconSmallDisabled: <ViaGlobal width="24" height="24" disabled />,
      iconLargeDisabled: <ViaGlobal width="60" height="60" disabled />,
      name: "GLOBAL",
    },
    {
      icon: <ViaTravel width="40" height="40" />,
      iconsmall: <ViaTravel width="24" height="24" />,
      iconlarge: <ViaTravel width="60" height="60" />,
      iconDisabled: <ViaTravel width="40" height="40" disabled />,
      iconSmallDisabled: <ViaTravel width="24" height="24" disabled />,
      iconLargeDisabled: <ViaTravel width="60" height="60" disabled />,
      name: "TRAVEL",
    },
    {
      icon: <ViaInbound width="40" height="40" />,
      iconsmall: <ViaInbound width="24" height="24" />,
      iconlarge: <ViaInbound width="60" height="60" />,
      iconDisabled: <ViaInbound width="40" height="40" disabled />,
      iconSmallDisabled: <ViaInbound width="24" height="24" disabled />,
      iconLargeDisabled: <ViaInbound width="60" height="60" disabled />,
      name: "INBOUND",
    },
    {
      icon: <ViaCourses width="40" height="40" />,
      iconsmall: <ViaCourses width="24" height="24" />,
      iconlarge: <ViaCourses width="60" height="60" />,
      iconDisabled: <ViaCourses width="40" height="40" disabled />,
      iconSmallDisabled: <ViaCourses width="24" height="24" disabled />,
      iconLargeDisabled: <ViaCourses width="60" height="60" disabled />,
      name: "COURSES",
    },
    {
      icon: <ViaContacts width="40" height="40" />,
      iconsmall: <ViaContacts width="24" height="24" />,
      iconlarge: <ViaContacts width="60" height="60" />,
      iconDisabled: <ViaContacts width="40" height="40" disabled />,
      iconSmallDisabled: <ViaContacts width="24" height="24" disabled />,
      iconLargeDisabled: <ViaContacts width="60" height="60" disabled />,
      name: "CONTRACTS",
    },
  ];

  const matchedIcons = org?.data?.organizationProducts
    ?.filter((product: any) => product.name !== "SETTINGS")
    .map((item: any) => {
      const matchingIcon = ClientFeatureListData.find(
        (localIcon) => localIcon.name === item.name
      );

      return {
        ...item,
        icon: matchingIcon ? matchingIcon.icon : "",
        iconsmall: matchingIcon ? matchingIcon.iconsmall : "",
        iconlarge: matchingIcon ? matchingIcon.iconlarge : "",
        iconDisabled: matchingIcon ? matchingIcon.iconDisabled : "",
        iconSmallDisabled: matchingIcon ? matchingIcon.iconSmallDisabled : "",
        iconLargeDisabled: matchingIcon ? matchingIcon.iconLargeDisabled : "",
      };
    });

  return matchedIcons;
}
