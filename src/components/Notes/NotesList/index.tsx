import Search from "@/components/common/Forms/Search";
import { Button, Card, Placeholder } from "react-bootstrap";
import styles from "./styles.module.css";
import AddNoteModal from "@/components/Notes/AddNoteModal";
import { useState } from "react";
import { useGetOrgNotesQuery } from "@/store/features/api/apiSlice";

type Note = {
  guid: string;
  content: string;
};

const NotesList = ({ orgId }: { orgId: string }) => {
  const { data: notes } = useGetOrgNotesQuery(orgId);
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
      <div className="bg-body px-4 my-4 rounded-3 border">
        {notes?.data.map((note: Note) => {
          return (
            <Card key={note.guid} body className="rounded-4 shadow my-4">
              <div className="d-flex justify-content-between">
                <div className="d-md-flex align-items-center">
                  <span className={`${styles.note__header} pe-2`}>
                    Cheyenne Kenter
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
              <div className="mt-2 mb-4">{note.content}</div>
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
