import Search from "@/components/common/Forms/Search";
import { Button, Card, Placeholder } from "react-bootstrap";
import styles from "./styles.module.css";
import AddNoteModal from "@/components/Notes/AddNote";
import { useEffect, useState } from "react";
import {
  useDeleteOrgNoteMutation,
  useGetCurrentUserQuery,
  useGetOrgNotesQuery,
} from "@/store/features/api/apiSlice";
import ConfirmDeletion from "@/components/common/ConfirmDeletion";
import { Note } from "@/types/note";

const NotesList = ({ partnerOrgId }: { partnerOrgId: string }) => {
  const partnerOrgIds = [partnerOrgId];

  const { data: currentUser } = useGetCurrentUserQuery(null)
  const { data: notes, isLoading, isError } = useGetOrgNotesQuery(partnerOrgId);
  const [deleteNote, { isLoading: isDeleting, isSuccess: isDeleted }] =
    useDeleteOrgNoteMutation();

  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    if (notes) {
      setSearchResults(notes?.data.consolidatedList);
    }
  }, [notes]);

  const handleSearchChange = (e: any) => {
    if (!e.target.value) return setSearchResults(notes?.data.consolidatedList);
    const result = notes?.data.consolidatedList.filter(
      (note: any) =>
        note.content.toLowerCase().includes(e.target.value.toLowerCase()) ||
        note.createdBy.firstName
          .toLowerCase()
          .includes(e.target.value.toLowerCase()) ||
        note.createdBy.lastName
          .toLowerCase()
          .includes(e.target.value.toLowerCase())
    );
    setSearchResults(result);
  };

  const [orgNoteId, setOrgNoteId] = useState<string | null>();
  const [deleteArgs, setDeleteArgs] = useState({});

  const [showAddNoteModal, setShowAddNoteModal] = useState(false);
  const handleCloseAddNoteModal = () => {
    setOrgNoteId(null);
    setShowAddNoteModal(false);
  };
  const handleShowAddNoteModal = (id: string | null) => {
    setOrgNoteId(id!);
    setShowAddNoteModal(true);
  };

  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = (noteId: string) => {
    setDeleteArgs({ partnerOrgId, noteId });
    setShowDelete(true);
  };

  return (
    <section className="bg-body p-4 border-start border-end border-bottom rounded shadow">
      <div className="d-flex flex-column flex-sm-row align-items-sm-end justify-content-between">
        <Search
          placeholder="Search Notes"
          handleSearchChange={handleSearchChange}
        />
        <div className="mt-2 mt-sm-0">
          <Button
            className={styles.add__note__btn}
            onClick={() => handleShowAddNoteModal(null)}
          >
            <span>
              <i className="bi bi-plus pe-1"></i>
              Add Note
            </span>
          </Button>
        </div>
      </div>
      {isLoading ? (
        <div className={styles.fetch__message}>Loading. Please wait...</div>
      ) : isError ? (
        <div className={styles.fetch__message}>
          Error fetching notes. Please try again later.
        </div>
      ) : searchResults.length === 0 ? (
        <div className={styles.fetch__message}>No notes found.</div>
      ) : (
        <div className="bg-body px-4 my-4 rounded-3 border">
          {searchResults?.map((note: Note) => {
            return (
              <Card key={note.guid} body className="rounded-4 shadow my-4">
                <div className="d-flex justify-content-between align-items-start">
                  <div className="d-md-flex">
                    <div>
                      <span className={`${styles.note__header} pe-2`}>
                        {note.createdBy.firstName} {note.createdBy.lastName}
                      </span>
                    </div>
                    <div>
                      <span className={styles.note__date}>
                        {note.metaDataResponseDTO.modifiedDate}
                      </span>
                    </div>
                  </div>
                  {(note.notesType === "1" && note.createdBy.guid === currentUser?.data?.userDetails?.guid) && (
                    <div className="d-flex align-items-center">
                      <Button
                        role="button"
                        variant="link"
                        className="btn-link-danger"
                        onClick={() => handleShowDelete(note.guid)}
                      >
                        <span className="d-none d-sm-inline">
                          <span aria-hidden="true" className="bi bi-trash-fill pe-2"></span>
                          Delete
                        </span>
                      </Button>
                      <Button
                        variant="link"
                        className="btn-link-primary"
                        onClick={() => handleShowAddNoteModal(note.guid)}
                      >
                        <span aria-hidden="true" className="bi bi-pencil-fill pe-2"></span>
                        <span className="d-none d-sm-inline">Edit</span>
                      </Button>
                    </div>
                  )}
                </div>
                <div className="mt-2 mb-4">{note.content}</div>
                <div className={styles.note__footer}>
                  <i className="bi bi-file-earmark-text-fill pe-2"></i>
                  {note.notesType === "1"
                    ? "Organization Note"
                    : `Contract Note | ${note.contractName}`}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <AddNoteModal
        show={showAddNoteModal}
        handleClose={handleCloseAddNoteModal}
        partnerOrgIds={partnerOrgIds}
        orgNoteId={orgNoteId!}
      />
      <ConfirmDeletion
        show={showDelete}
        handleClose={handleCloseDelete}
        handleDelete={deleteNote}
        deleteArgs={deleteArgs}
        isLoading={isDeleting}
        isSuccess={isDeleted}
        item="note"
        title="Internal Note"
        message="Note Deleted"
        type="Note"
      />
    </section>
  );
};

export default NotesList;
