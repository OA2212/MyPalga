import { format } from 'date-fns/esm';
import { useEffect, useRef, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';

function ModalEditRequest(props) {
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const refDescription = useRef(null)
    const refStatus = useRef(null)

    const editRequest = () => {
        const newRequest = {
            id: props.request.id,
            date: props.request.date,
            description: refDescription.current.value,
            status: refStatus.current.value,
            soldierId: props.request.soldierId,
            soldier: props.request.soldier,
            userId: props.request.userId,
            user: props.request.user
        }
        props.editRequest(newRequest)
        handleClose()
    }

    return (
        <>
            <Button size="sm" variant="primary" onClick={handleShow}>
                עדכון בקשה
            </Button>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>עדכון בקשה</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1" >
                            <Form.Label>שם</Form.Label>
                            <h4>{props.request.soldier !== null ? props.request.soldier.name : props.request.user.name}</h4>
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1" >
                            <Form.Label>תאריך הגשת הבקשה</Form.Label>
                            <h6>{format(new Date(props.request.date), "dd/MM/yy")}</h6>
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <Form.Label>תיאור</Form.Label>
                            <Form.Control ref={refDescription} type="text" defaultValue={props.request.description} placeholder="תיאור הבקשה" autoFocus />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <Form.Label>סטטוס בקשה</Form.Label>
                            <Form.Control ref={refStatus} type="text" defaultValue={props.request.status} placeholder="סטטוס הבקשה" autoFocus />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button size="sm" variant="secondary" onClick={handleClose}>
                        סגור
                    </Button>
                    <Button size="sm" variant="primary" onClick={editRequest}>
                        עדכן
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}

export default ModalEditRequest;