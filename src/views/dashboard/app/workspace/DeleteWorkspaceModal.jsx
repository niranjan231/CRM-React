import { Modal, Button } from "react-bootstrap";

const ConfirmDeleteModal = ({ show, onHide, onConfirm, workspace }) => (
  <Modal show={show} onHide={onHide} centered>
    <Modal.Header closeButton>
      <Modal.Title>Delete Workspace</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      Are you sure you want to delete the workspace{' '}
      <strong>{workspace?.name}</strong>?
    </Modal.Body>
    <Modal.Footer>
      <Button variant="secondary" onClick={onHide}>
        Cancel
      </Button>
      <Button variant="danger" onClick={() => onConfirm(workspace._id)}>
        Delete
      </Button>
    </Modal.Footer>
  </Modal>
);
export default ConfirmDeleteModal;
