import Search from "@/components/common/Forms/Search";
import { Button, Card, Placeholder } from "react-bootstrap";
import styles from "./styles.module.css";
import { useEffect, useState } from "react";
import {
  useDeleteConNoteMutation,
  useGetConNotesQuery,
  useGetCurrentUserQuery,
} from "@/store/features/api/apiSlice";
import ConfirmDeletion from "@/components/common/ConfirmDeletion";
import AddContractNoteModal from "../AddContractNoteModal";

type Note = {
  guid: string;
  content: string;
};

const ContractNotesList = ({ contractId }: { contractId: string }) => {
  const { data: currentUser } = useGetCurrentUserQuery(null)

  const [skip, setSkip] = useState(true)

  useEffect(() => {
    if (contractId) {
      setSkip(false)
    }
  }, [contractId])

  const { data: notes, isLoading, isError } = useGetConNotesQuery(contractId, { skip: skip });
  const contractsIds = [contractId];
  const [deleteConNote, { isLoading: isNoteDeleting, isSuccess: isNoteDeleted }] =
    useDeleteConNoteMutation();
  const [searchResults, setSearchResults] = useState([]);
  const [showAddNoteModal, setShowAddNoteModal] = useState(false);

  const [conNoteId, setConNoteId] = useState("");
  const [deleteArgs, setDeleteArgs] = useState({});

  const [showDelete, setShowDelete] = useState(false);
  const handleCloseDelete = () => setShowDelete(false);
  const handleShowDelete = (conNoteId: string) => {
    setDeleteArgs({ contractId, conNoteId });
    setShowDelete(true);
  };

  useEffect(() => {
    if (notes) {
      setSearchResults(notes?.data.loadContractList);
    }
  }, [notes]);

  const handleSearchChange = (e: any) => {
    if (!e.target.value) return setSearchResults(notes?.data.loadContractList);
    const result = notes?.data.loadContractList.filter((note: any) =>
      note.content.toLowerCase().includes(e.target.value.toLowerCase())
    );
    setSearchResults(result);
  };

  const handleCloseAddNoteModal = () => {
    setConNoteId('');
    setShowAddNoteModal(false);
  };

  const handleShowAddNoteModal = (id: string | null) => {
    setConNoteId(id!);
    setShowAddNoteModal(true);
  };

  return (
    <section className="bg-body p-4 border-start border-end border-bottom rounded shadow">
      <div className="d-flex flex-column flex-sm-row align-items-sm-end justify-content-between">
        <Search
          placeholder="Search Notes"
          handleSearchChange={handleSearchChange}
        />
        <div className="mt-2 mt-sm-0">
          <Button className={styles.add__note__btn} onClick={() => handleShowAddNoteModal(null)}>
            <span>
              <span aria-hidden="true"  className="bi bi-plus pe-1"></span>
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
      ) : notes?.data.loadContractList.length === 0 ? (
        <div className={styles.fetch__message}>No notes found.</div>
      ) : (
        <div className="bg-body px-4 my-4 rounded-3 border">
          {searchResults.map((note: any) => {
            return (
              <Card key={note.guid} body className="rounded-4 shadow my-4">
                <div className="d-flex justify-content-between align-items-start">
                  <div className="d-md-flex">
                    <div>
                      <span className={`${styles.note__header} pe-2`}>
                        {note?.metaData?.createdBy?.firstName} {note?.metaData?.createdBy?.lastName}
                      </span>
                    </div>
                    <div>
                      <span className={styles.note__date}>
                        {note?.metaData?.createDate}
                      </span>
                    </div>
                  </div>
                  {note.metaData.createdBy.guid === currentUser?.data?.userDetails?.guid &&
                    (<div className="d-flex align-items-center">
                      <Button
                        variant="link-danger"
                        onClick={() => handleShowDelete(note.guid)}
                      >
                        <span aria-hidden="true" className="bi bi-trash-fill pe-2"></span>
                        <span className="d-none d-sm-inline">Delete</span>
                      </Button>
                      <Button variant="link-primary" onClick={() => handleShowAddNoteModal(note.guid)}>
                        <span aria-hidden="true" className="bi bi-pencil-fill pe-2"></span>
                        <span className="d-none d-sm-inline">Edit</span>
                      </Button>
                    </div>)
                  }
                </div>
                <div className="mt-2 mb-4">{note.content}</div>
                <div className={styles.note__footer}>
                  <span aria-hidden="true" className="bi bi-file-earmark-text-fill pe-2"></span>{note?.noteType} | {note?.contractName}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <AddContractNoteModal
        show={showAddNoteModal}
        handleClose={handleCloseAddNoteModal}
        contractsIds={contractsIds}
        conNoteId={conNoteId}
        pageType="notes"
      />
      <ConfirmDeletion
        show={showDelete}
        handleClose={handleCloseDelete}
        handleDelete={deleteConNote}
        deleteArgs={deleteArgs}
        isLoading={isNoteDeleting}
        isSuccess={isNoteDeleted}
        item="note"
        title="Internal Note"
        message="Note Deleted"
        type="contractNote"
      />
    </section>
  );
};

export default ContractNotesList;