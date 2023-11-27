import Search from "@/components/common/Forms/Search";
import { Button, Card } from "react-bootstrap";
import styles from "./styles.module.css";
import AddNoteModal from "@/components/Notes/AddNoteModal";
import { useState } from "react";

const notes = [
  {
    userName: "Cheyenne Kenter",
    body: "Lorem ipsum dolor sit amet, vince adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  {
    userName: "Lindsey West",
    body: "Lorem ipsum dolor sit amet, vince adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  {
    userName: "Cheyenne Kenter",
    body: "Lorem ipsum dolor sit amet, vince adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
];

const NotesList = ({ orgId }: { orgId: string }) => {
  const [showAddNoteModal, setShowAddNoteModal] = useState(false);
  const handleCloseAddNoteModal = () => setShowAddNoteModal(false);
  const handleShowAddNoteModal = () => setShowAddNoteModal(true);
  return (
    <section>
      <div className="d-flex align-items-end justify-content-between">
        <Search placeholder="Search Notes" />
        <div>
          <Button onClick={handleShowAddNoteModal}>
            <i className="bi bi-plus pe-1"></i>
            <span>Add Note</span>
          </Button>
        </div>
      </div>
      <div className="bg-body px-4 mt-4 rounded-3 border">
        {notes.map((note) => {
          return (
            <Card key={note.userName} body className="rounded-4 shadow my-4">
              <div className="d-flex justify-content-between">
                <div className="d-md-flex align-items-center">
                  <span className={`${styles.note__header} pe-2`}>
                    {note.userName}
                  </span>
                  <span className={styles.note__date}>
                    Nov 2, 2023 @ 12:00 PM EST
                  </span>
                </div>
                <div className="d-flex align-items-center">
                  <Button variant="link-danger">
                    <i className="bi bi-trash-fill pe-2"></i>
                    <span className="d-none d-sm-inline">Delete</span>
                  </Button>
                  <Button variant="link-primary">
                    <i className="bi bi-pencil-fill pe-2"></i>
                    <span className="d-none d-sm-inline">Edit</span>
                  </Button>
                </div>
              </div>
              <div className="mt-2 mb-4">{note.body}</div>
              <div className={styles.note__footer}>
                <i className="bi bi-file-earmark-text-fill pe-2"></i>Contract
                Note | Contract Name
              </div>
            </Card>
          );
        })}
      </div>
      <AddNoteModal
        show={showAddNoteModal}
        handleClose={handleCloseAddNoteModal}
        orgId={orgId}
      />
    </section>
  );
};

export default NotesList;
