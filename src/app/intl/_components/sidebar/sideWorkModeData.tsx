
import { FileEarmarkFill as File,
PersonCircle as Profile,
DisplayFill as Virtual,
PeopleFill as Companion,
TagFill as Financial
} from 'react-bootstrap-icons';

export const sideWorkModeData = [
    {
      id: 1,
      icon: Profile,
      label: "Personal Information",
      route: "/intl/dashboard/workflow"
    },
    {
      id: 2,
      icon: File,
      label: "Passport & SEVIS Information",
      route: "/intl/dashboard/workflow/sevisinformation"
    },
    {
      id: 3,
      icon: Virtual,
      label: "Virtual Oriantation",
      route: "#"
    },
    {
      id: 4,
      icon: Companion,
      label: "Travel Companions",
      route: "#"
    },
    {
      id: 5,
      icon: Financial,
      label: "Financial Funding",
      route: "#"
    },
    
  ]