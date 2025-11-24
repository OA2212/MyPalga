import { useEffect, useRef, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';

function ModalEditItem(props) {
    const [show, setShow] = useState(false);
    const handleClose = () => {setShow(false) 
        props.setShow(false)};
    const refItem = useRef(null)
    const refSerialNumber = useRef(null)

    useEffect(() => {
        setShow(true)
    }, [])

    const editItem = () => {
        const newItem = {
            id: props.itemData.id,
            item: refItem.current.value,
            serialNumber: Number(refSerialNumber.current.value),
            soldierId: props.itemData.soldierId,
            soldier: props.itemData.soldier,
            userId: props.itemData.userId,
            user: props.itemData.user
        }
        props.editItem(newItem)
        handleClose()
    }

    return (
        <>
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>הוספת פריט חדש</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <Form.Label>שם פריט</Form.Label>
                            <Form.Control ref={refItem} type="text" defaultValue={props.itemData.item} placeholder="שם פריט" autoFocus />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1" >
                            <Form.Label>מספר סידורי</Form.Label>
                            <Form.Control ref={refSerialNumber} type="text" defaultValue={props.itemData.serialNumber} placeholder="מספר סידורי" autoFocus />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button size="sm" variant="secondary" onClick={handleClose}>
                        סגור
                    </Button>
                    <Button size="sm" variant="primary" onClick={editItem}>
                        הוספה
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}
export default ModalEditItem;