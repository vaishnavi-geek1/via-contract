import "ag-grid-enterprise";
import { ModuleRegistry, provideGlobalGridOptions } from 'ag-grid-community';
import { AllEnterpriseModule, LicenseManager } from 'ag-grid-enterprise';

const AgGridKey = () => {
  const agGridKey =
    "Using_this_{AG_Grid}_Enterprise_key_{AG-066943}_in_excess_of_the_licence_granted_is_not_permitted___Please_report_misuse_to_legal@ag-grid.com___For_help_with_changing_this_key_please_contact_info@ag-grid.com___{Via_TRM}_is_granted_a_{Single_Application}_Developer_License_for_the_application_{VIA_TRM}_only_for_{3}_Front-End_JavaScript_developers___All_Front-End_JavaScript_developers_working_on_{VIA_TRM}_need_to_be_licensed___{VIA_TRM}_has_been_granted_a_Deployment_License_Add-on_for_{2}_Production_Environments___This_key_works_with_{AG_Grid}_Enterprise_versions_released_before_{13_November_2025}____[v3]_[01]_MTc2Mjk5MjAwMDAwMA==388553d93f0cb11071fbf9ea6da14012";
  LicenseManager.setLicenseKey(agGridKey);
  ModuleRegistry.registerModules([AllEnterpriseModule]);

  // Mark all grids as using legacy themes
  provideGlobalGridOptions({ theme: "legacy"});

  return <></>;
};

export default AgGridKey;
