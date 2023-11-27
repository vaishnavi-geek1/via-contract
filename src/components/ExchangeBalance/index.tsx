import Search from "@/components/common/Forms/Search";
import {
  Badge,
  Button,
  ButtonGroup,
  Card,
  Dropdown,
  Form,
} from "react-bootstrap";
import styles from "./styles.module.css";
import { useState ,useMemo} from "react";
import AgGrid from "../common/AgGrid";

const ExchangeBalance = ({ orgId }: { orgId: string }) => {

    const [columnDefs, setColumnDefs] = useState([
        {
          field: "contractName",
          headerName: "Contract Name",
          cellRenderer: 'First Last',
          headerCheckboxSelection: true,
          checkboxSelection: true,
          cellStyle: { textAlign: "start", fontWeight: "700" },
          headerClass: "contractHead"
        },
        { 
          field: "partnerOrganization", 
          headerName: "Partner Organization",
          cellRenderer: '2132',
          cellStyle: { textAlign: "start", fontWeight: "700" },
          headerClass: "contractHead"
        },
        { field: "contactType", headerName: "Email",cellStyle: { textAlign: "start" },headerClass: "contractHead"},
        { field: "assignedTo", headerName: "Balance Type" ,cellStyle: { textAlign: "start"},headerClass: "contractHead"},
        { field: "status", headerName: "Date Added",cellStyle: { textAlign: "start" },headerClass: "contractHead",cellRenderer: 'test'},
        { field: "status", headerName: "Added By",cellStyle: { textAlign: "start" },headerClass: "contractHead",cellRenderer: 'test1'}
      ]);
    
      const defaultColDef = useMemo(
        () => ({
          flex: 1,
          sortable: true,
          filter: true,
          minWidth: 100,
          cellStyle: { textAlign: "center" },
        }),
        []
      );
    
      const [rowData, setRowData] = useState([
        {
          contactType: "Exchange",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Active"
        },
        {
          contactType: "General",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Expired"
        },
        {
          contactType: "Exchange",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Active"
        },
        {
          contactType: "General",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Expired"
        },
        {
          contactType: "Exchange",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Active"
        },
        {
          contactType: "General",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Expired"
        },
        {
          contactType: "General",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Active"
        },
        {
          contactType: "Exchange",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Expired"
        },
        {
          contactType: "General",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Active"
        },
        {
          contactType: "Exchange",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Expired"
        },
        {
          contactType: "General",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Active"
        },
        {
          contactType: "Exchange",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Active"
        },
        {
          contactType: "General",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Expired"
        },
        {
          contactType: "Exchange",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Active"
        },
        {
          contactType: "General",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Active"
        },
        {
          contactType: "Exchange",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Expired"
        },
        {
          contactType: "General",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Active"
        },
        {
          contactType: "Exchange",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Expired"
        },
        {
          contactType: "General",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Active"
        },
        {
          contactType: "Exchange",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Expired"
        },
        {
          contactType: "General",
          primaryContact: "Full Name",
          assignedTo: "Full Name",
          activeCotracts: "1",
          status:"Active"
        },
      ]);

  return (
    <section>
        <AgGrid
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            rowData={rowData}
            enableRangeSelection={true}
            paginationPageSize={15}
        />
      
    </section>
  );
};

export default ExchangeBalance;
