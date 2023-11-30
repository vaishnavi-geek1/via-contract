import Search from "@/components/common/Forms/Search";
import { Button, Card, Placeholder } from "react-bootstrap";
import styles from "./styles.module.css";
import AddNoteModal from "@/components/Notes/AddNoteModal";
import { useEffect, useState } from "react";
import {
  useDeleteOrgNoteMutation,
  useGetOrgNotesQuery,
} from "@/store/features/api/apiSlice";
import ConfirmDeletion from "@/components/common/ConfirmDeletion";

type Note = {
  guid: string;
  content: string;
};

const NotesList = ({ partnerOrgId }: { partnerOrgId: string }) => {
  const { data: notes } = useGetOrgNotesQuery(partnerOrgId);
  const [deleteNote, { isLoading: isNoteDeleting, isSuccess: isNoteDeleted }] =
    useDeleteOrgNoteMutation();

  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    if (notes?.data) {
      setSearchResults(notes?.data);
    }
  }, [notes?.data]);

  const handleSearchChange = (e: any) => {
    if (!e.target.value) return setSearchResults(notes?.data);
    const result = notes?.data.filter((note: any) =>
      note.content.includes(e.target.value)
    );
    setSearchResults(result);
  };

  const [showAddNoteModal, setShowAddNoteModal] = useState(false);
  const handleCloseAddNoteModal = () => setShowAddNoteModal(false);
  const handleShowAddNoteModal = () => setShowAddNoteModal(true);

  const [orgNoteId, setOrgNoteId] = useState("");
  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = (id: string) => {
    setOrgNoteId(id);
    setShowDelete(true);
  };

  return (
    <section>
      <div className="d-flex align-items-end justify-content-between">
        <Search
          placeholder="Search Notes"
          handleSearchChange={handleSearchChange}
        />
        <div>
          <Button onClick={handleShowAddNoteModal}>
            <i className="bi bi-plus pe-1"></i>
            <span>Add Note</span>
          </Button>
        </div>
      </div>
      <div className="bg-body px-4 my-4 rounded-3 border">
        {searchResults?.map((note: Note) => {
          return (
            <Card key={note.guid} body className="rounded-4 shadow my-4">
              <div className="d-flex justify-content-between align-items-start">
                <div className="d-md-flex">
                  <div>
                    <span className={`${styles.note__header} pe-2`}>
                      Cheyenne Kenter
                    </span>
                  </div>
                  <div>
                    <span className={styles.note__date}>
                      Nov 2, 2023 | 12:00 PM EST
                    </span>
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <Button
                    variant="link-danger"
                    onClick={() => handleShowDelete(note.guid)}
                  >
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
        orgId={partnerOrgId}
      />
      <ConfirmDeletion
        show={showDelete}
        handleClose={handleCloseDelete}
        handleDelete={deleteNote}
        orgId={partnerOrgId}
        id={orgNoteId}
        isLoading={isNoteDeleting}
        isSuccess={isNoteDeleted}
        item="note"
        title="Internal Note"
        message="Note Deleted"
      />
    </section>
  );
};

export default NotesList;
