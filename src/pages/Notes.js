import axios from "axios";
import { useEffect, useState } from "react";
import {
    Alert,
    Button,
    Card,
    Col,
    Container,
    Form,
    Modal,
    Row,
    Spinner,
} from "react-bootstrap";
import AnimationTitles from "../components/functions/AnimationTitles";

// The base URL for the API. Your server.js runs on port 4000.
const API_URL = "http://localhost:4000/api/v1/notes";

function NotesPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State for the new note form
  const [newNote, setNewNote] = useState({ title: "", content: "" });

  // State for the edit modal
  const [showEditModal, setShowEditModal] = useState(false);
  const [currentNote, setCurrentNote] = useState(null);

  // Fetch all notes from the backend
  const fetchNotes = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setNotes(response.data.notes);
      setError(null);
    } catch (err) {
      setError("Failed to fetch notes. Is the server running?");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Handle form input changes for new note
  const handleNewNoteChange = (e) => {
    setNewNote({ ...newNote, [e.target.name]: e.target.value });
  };

  // Handle creating a new note
  const handleCreateNote = async (e) => {
    e.preventDefault();
    if (!newNote.title || !newNote.content) {
      setError("Title and content are required.");
      return;
    }
    try {
      await axios.post(API_URL, newNote);
      setNewNote({ title: "", content: "" }); // Reset form
      fetchNotes(); // Refresh notes list
    } catch (err) {
      setError("Failed to create note.");
      console.error(err);
    }
  };

  // Handle deleting a note
  const handleDeleteNote = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchNotes(); // Refresh notes list
    } catch (err) {
      setError("Failed to delete note.");
      console.error(err);
    }
  };

  // Open the edit modal
  const handleShowEditModal = (note) => {
    setCurrentNote(note);
    setShowEditModal(true);
  };

  // Close the edit modal
  const handleCloseEditModal = () => {
    setShowEditModal(false);
    setCurrentNote(null);
  };

  // Handle form input changes for editing a note
  const handleEditNoteChange = (e) => {
    setCurrentNote({ ...currentNote, [e.target.name]: e.target.value });
  };

  // Handle updating a note
  const handleUpdateNote = async () => {
    try {
      await axios.put(`${API_URL}/${currentNote.id}`, {
        title: currentNote.title,
        content: currentNote.content,
      });
      handleCloseEditModal();
      fetchNotes(); // Refresh notes list
    } catch (err) {
      setError("Failed to update note.");
      console.error(err);
    }
  };

  return (
    <div className="properties">
      <Container>
        <AnimationTitles title="My Notes" className="title mx-auto" />
        {error && <Alert variant="danger">{error}</Alert>}

        {/* Form to create a new note */}
        <Card className="bg-black-100 my-4">
          <Card.Body>
            <Card.Title as="h4">Add a New Note</Card.Title>
            <Form onSubmit={handleCreateNote}>
              <Form.Group className="mb-3">
                <Form.Label className="text-white">Title</Form.Label>
                <Form.Control
                  type="text"
                  name="title"
                  value={newNote.title}
                  onChange={handleNewNoteChange}
                  placeholder="Enter note title"
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label className="text-white">Content</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="content"
                  value={newNote.content}
                  onChange={handleNewNoteChange}
                  placeholder="Enter note content"
                />
              </Form.Group>
              <Button variant="primary" type="submit">
                Add Note
              </Button>
            </Form>
          </Card.Body>
        </Card>

        {/* Display notes */}
        <Row>
          {loading ? (
            <Spinner animation="border" role="status" className="mx-auto text-white">
              <span className="visually-hidden">Loading...</span>
            </Spinner>
          ) : (
            notes.map((note) => (
              <Col key={note.id} md={6} lg={4} className="mb-4">
                <Card className="bg-black-100 h-100 text-white">
                  <Card.Body className="d-flex flex-column">
                    <Card.Title>{note.title}</Card.Title>
                    <Card.Text className="flex-grow-1">{note.content}</Card.Text>
                    <div className="mt-auto">
                      <Button variant="secondary" size="sm" className="me-2" onClick={() => handleShowEditModal(note)}>Edit</Button>
                      <Button variant="danger" size="sm" onClick={() => handleDeleteNote(note.id)}>Delete</Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))
          )}
        </Row>

        {/* Edit Note Modal */}
        {currentNote && (
          <Modal show={showEditModal} onHide={handleCloseEditModal} centered>
            <Modal.Header closeButton>
              <Modal.Title>Edit Note</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Title</Form.Label>
                  <Form.Control type="text" name="title" value={currentNote.title} onChange={handleEditNoteChange} />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Content</Form.Label>
                  <Form.Control as="textarea" rows={3} name="content" value={currentNote.content} onChange={handleEditNoteChange} />
                </Form.Group>
              </Form>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={handleCloseEditModal}>Close</Button>
              <Button variant="primary" onClick={handleUpdateNote}>Save Changes</Button>
            </Modal.Footer>
          </Modal>
        )}
      </Container>
    </div>
  );
}

export default NotesPage;