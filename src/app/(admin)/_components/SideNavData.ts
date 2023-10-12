import {
  GridFill as Dashboard,
  PeopleFill as Travelers,
  CalendarEventFill as Events,
  CalendarWeekFill as Programs,
  FileEarmarkTextFill as Applications,
  FileTextFill as Forms,
  WrenchAdjustable as Builder
} from "react-bootstrap-icons";

export const SideNavData = [
  {
    icon: Dashboard,
    label: "Dashboard",
    route: "/dashboard",
  },
  {
    icon: Travelers,
    label: "Travelers",
    route: "#",
  },
  {
    id: 3,
    icon: Events,
    label: "Events",
    route: "#",
  },
  {
    id: 4,
    icon: Programs,
    label: "Programs",
    route: "#",
  },
  {
    id: 5,
    icon: Applications,
    label: "Applications",
    route: "#",
  },
  {
    id: 6,
    icon: Forms,
    label: "Forms",
    route: "#",
  },
  {
    id: 7,
    icon: Builder,
    label: "Builder",
    route: "/form-builder",
  },
];
