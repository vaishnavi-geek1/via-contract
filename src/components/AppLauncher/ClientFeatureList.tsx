import ViaInbound from "@/svg/Product Type=Inbound V2";
import ViaContacts from "@/svg/Product Type=Via Contracts";
import ViaCourses from "@/svg/Product Type=Via Courses";
import ViaGlobal from "@/svg/Product Type=Via Global";
import ViaTravel from "@/svg/Product Type=Via Travel";
import { useSelector } from "react-redux";

export default function ClientFeatureList() {
  const { userDetailAuth } = useSelector((store: any) => store.userAuth);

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
    userDetailAuth?.organizationDetails?.organizationProducts?.map(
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
  const customSort = (a: any, b: any) => {
    const labelA = a.label.toUpperCase().split(" ");
    const labelB = b.label.toUpperCase().split(" ");

    for (let i = 0; i < Math.min(labelA.length, labelB.length); i++) {
      if (labelA[i] !== labelB[i]) {
        return labelA[i].localeCompare(labelB[i]);
      }
    }

    return labelA.length - labelB.length;
  };
  const sortedArray = matchedIcons?.sort(customSort);

  return sortedArray;
}
