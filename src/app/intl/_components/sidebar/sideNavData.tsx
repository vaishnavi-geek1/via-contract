import {
  SendFill as SubmitIcon,
  BookHalf as ViaCourses,
  HouseDoorFill as Home,
  ChatFill as Messages,
  FileTextFill as Documents,
  MortarboardFill as MyProgram,
  PersonCircle as MyProfile,
} from "react-bootstrap-icons";
export const SideNavDataStudent = [
  {
    id: 1,
    icon: ViaCourses,
    label: "Information & procedures",
    route: "#"
  },
  {
    id: 2,
    icon: SubmitIcon,
    label: "Submit a Request",
    route: "/intl/dashboard/workflow"
  },
  {
    id: 3,
    icon: Home,
    label: "Dashboard",
    route: "/intl/dashboard"
  },
  {
    id: 4,
    icon: Messages,
    label: "Messages",
    route: "#"
  },
  {
    id: 5,
    icon: Documents,
    label: "Documents",
    route: "#"
  },
  {
    id: 6,
    icon: MyProgram,
    label: "My Programs",
    route: "#"
  },
  {
    id: 7,
    icon: MyProfile,
    label: "My Profile",
    route: "#"
  },

]