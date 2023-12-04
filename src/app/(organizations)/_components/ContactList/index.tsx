import Search from "@/components/common/Forms/Search";
import { useState } from "react";
import { Button } from "react-bootstrap";
import AddContact from "../AddContact";

const ContactList = ({ partnerOrgId }: { partnerOrgId: string }) => {
  const [showAddContact, setShowAddContact] = useState(false);
  const handleCloseAddContact = () => setShowAddContact(false);
  const handleShowAddContact = () => setShowAddContact(true);
  return (
    <div className="my-3">
      <div className="d-xl-flex d-lg-flex align-items-end justify-content-between">
        <div className="d-xl-flex d-lg-flex d-sm-flex align-items-center justify-content-between">
          <Search placeholder="Search Contacts" />
        </div>
        <div className="d-xl-flex d-lg-flex d-sm-flex align-items-center justify-content-between">
          <div>
            <Button variant="link text-decoration-none text-dark">
              <i className="bi bi-cloud-download-fill"></i>
            </Button>
          </div>

          <div className="mx-2">
            <Button onClick={handleShowAddContact}>
              <span className="fw-bold">
                <i className="bi bi-plus pe-2"></i>
                Add Contact
              </span>
            </Button>
          </div>
        </div>
      </div>
      <div>
        {/* <AgGrid
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          rowData={orgs?.data.map((data: any) => _mapOrgs(data))}
          onSelectionChanged={onSelectionChanged}
          paginationPageSize={15}
        /> */}
      </div>
      <AddContact
        show={showAddContact}
        handleClose={handleCloseAddContact}
        partnerOrgId={partnerOrgId}
      />
    </div>
  );
};

export default ContactList;
