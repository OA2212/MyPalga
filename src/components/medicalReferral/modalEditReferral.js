import { format } from 'date-fns';
import { useEffect, useRef, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';

function ModalEditReferral(props) {
    const [show, setShow] = useState(false);
    const handleClose = () => {
        setShow(false)
        props.setShow(false)
    };
    const refDescription = useRef(null)
    const refDate = useRef(props.referral.date)
    const refPlace = useRef(null)

    useEffect(() => {
        setShow(true)
    }, [])

    const editItem = () => {
        const newItem = {
            id: props.referral.id,
            date: refDate.current.value,
            description: refDescription.current.value,
            place: refPlace.current.value,
            soldierId: props.referral.soldierId,
            soldier: props.referral.soldier,
            userId: props.referral.userId,
            user: props.referral.user
        }
        props.editReferral(newItem)
        handleClose()
    }

    return (
        <>
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>עדכון הפנייה</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1" >
                            <Form.Label>שם</Form.Label>
                            <h4>{props.referral.soldier !== null ? props.referral.soldier.name : props.referral.user.name}</h4>
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1" >
                            <Form.Label>תאריך ההפנייה</Form.Label>
                            <Form.Control ref={refDate} type="datetime-local" defaultValue={format(new Date(props.referral.date), "yyyy-MM-dd HH:mm")} placeholder="תאריך ההפנייה" autoFocus />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <Form.Label>תיאור</Form.Label>
                            <Form.Control ref={refDescription} type="text" defaultValue={props.referral.description} placeholder="תיאור" autoFocus />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <Form.Label>מיקום</Form.Label>
                            <Form.Control ref={refPlace} type="text" defaultValue={props.referral.place} placeholder="מיקום" autoFocus />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button size="sm" variant="secondary" onClick={handleClose}>
                        סגור
                    </Button>
                    <Button size="sm" variant="primary" onClick={editItem}>
                        עדכן
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}
export default ModalEditReferral;