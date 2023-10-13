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
    route: "/admin/dashboard",
  },
  {
    icon: Travelers,
    label: "Travelers",
    route: "#",
  },
  {
    icon: Events,
    label: "Events",
    route: "#",
  },
  {
    icon: Programs,
    label: "Programs",
    route: "#",
  },
  {
    icon: Applications,
    label: "Applications",
    route: "#",
  },
  {
    icon: Forms,
    label: "Forms",
    route: "#",
  },
  {
    icon: Builder,
    label: "Builder",
    route: "#",
  },
];
