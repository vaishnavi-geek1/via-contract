import Search from "@/components/common/Forms/Search";
import { Button, Card, Placeholder } from "react-bootstrap";
import styles from "./styles.module.css";
import AddNoteModal from "@/components/Notes/AddNote";
import { useState } from "react";
import {
  useDeleteConNoteMutation,
  useGetConNotesQuery,
} from "@/store/features/api/apiSlice";
import ConfirmDeletion from "@/components/common/ConfirmDeletion";
import AddContractNoteModal from "../AddContractNoteModal";

type Note = {
  guid: string;
  content: string;
};

const ContractNotesList = ({ contractId }: { contractId: string }) => {
  const { data: notes } = useGetConNotesQuery(contractId);

  console.log(notes, "notes");
  const [deleteNote, { isLoading: isNoteDeleting, isSuccess: isNoteDeleted }] =
    useDeleteConNoteMutation();

  const [searchTerm, setSearchTerm] = useState("");

  const [showAddNoteModal, setShowAddNoteModal] = useState(false);
  const handleCloseAddNoteModal = () => setShowAddNoteModal(false);

  const [conNoteId, setConNoteId] = useState("");
  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = (id: string) => {
    setConNoteId(id);
    setShowDelete(true);
  };

  const handleShowAddNoteModal = (id: string | null) => {
    setConNoteId(id!);
    setShowAddNoteModal(true);
  };

  return (
    <section>
      <div className="d-flex align-items-end justify-content-between">
        <Search placeholder="Search Notes" />
        <div>
          <Button onClick={() => handleShowAddNoteModal(null)}>
            <i className="bi bi-plus pe-1"></i>
            <span>Add Note</span>
          </Button>
        </div>
      </div>
      <div className="bg-body px-4 my-4 rounded-3 border">
        {notes?.data?.loadContractList
          .filter((val: any) => {
            if (searchTerm === "") {
              return val;
            } else if (
              val.content.toLowerCase().includes(searchTerm.toLowerCase())
            ) {
              return val;
            }
          })
          .map((note: any) => {
            console.log(note, "note");
            return (
              <Card key={note.guid} body className="rounded-4 shadow my-4">
                <div className="d-flex justify-content-between align-items-start">
                  <div className="d-md-flex">
                    <div>
                      <span className={`${styles.note__header} pe-2`}>
                        {note?.createdBy?.firstName} {note?.createdBy?.lastName}
                      </span>
                    </div>
                    <div>
                      <span className={styles.note__date}>
                        {note?.createDate}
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
                  <i className="bi bi-file-earmark-text-fill pe-2"></i>
                  {note?.noteType} | {note?.contractName}
                </div>
              </Card>
            );
          })}
      </div>
      <AddContractNoteModal
        show={showAddNoteModal}
        handleClose={handleCloseAddNoteModal}
        contractsIds={contractsIds}
        conNoteId={conNoteId}
      />
      <ConfirmDeletion
        show={showDelete}
        handleClose={handleCloseDelete}
        handleDelete={deleteNote}
        orgId={contractId}
        id={conNoteId}
        isLoading={isNoteDeleting}
        isSuccess={isNoteDeleted}
        item="note"
        title="Internal Note"
        message="Note Deleted"
      />
    </section>
  );
};

export default ContractNotesList;
