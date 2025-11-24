import { useEffect, useRef, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import HttpTeamsService from '../../services/httpTeamsService';

function ModalAddNewItem(props) {
    const { setTzelemItems } = props
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const refItem = useRef(null)
    const refSerialNumber = useRef(null)
    const refSelectedSoldier = useRef(null)
    const [teamData, setTeam] = useState({})
    useEffect(() => {
        const httpTeams = new HttpTeamsService();
        httpTeams.getById(props.teamId).then(res => {
            setTeam(res.data)
            console.log(res.data)
        })
    }, [])

    const addItem = () => {
        let user_id = null
        let soldier_id = null
        if (JSON.parse(refSelectedSoldier.current.value).pakal !== undefined) {
            soldier_id = JSON.parse(refSelectedSoldier.current.value).id
        } else {
            user_id = JSON.parse(refSelectedSoldier.current.value).id
        }

        const newItem = {
            item: refItem.current.value,
            serialNumber: Number(refSerialNumber.current.value),
            soldierId: soldier_id,
            soldier: null,
            userId: user_id,
            user: null
        }
        props.addItem(newItem)
        handleClose()
    }

    return (
        <>
            <Button size="sm" variant="primary" onClick={handleShow}>
                הוספת פריט חדש
            </Button>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>הוספת פריט חדש</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <Form.Label>שם פריט</Form.Label>
                            <Form.Control ref={refItem} type="text" placeholder="שם פריט" autoFocus />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1" >
                            <Form.Label>מספר סידורי</Form.Label>
                            <Form.Control ref={refSerialNumber} type="text" placeholder="מספר סידורי" autoFocus />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1" >
                            <Form.Label>שיוך</Form.Label>
                            <Form.Select ref={refSelectedSoldier} aria-label="Default select example">
                                <option disabled selected>--בחר--</option>
                                <optgroup label="מפקדים">
                                    {teamData.users && teamData.users.map(user => (<option key={user.id} value={JSON.stringify(user)}>{user.name}</option>))}
                                </optgroup>
                                <optgroup label="לוחמים">
                                    {teamData.soldiers && teamData.soldiers.map(soldier => (<option key={soldier.id} value={JSON.stringify(soldier)}>{soldier.name}</option>))}
                                </optgroup>
                            </Form.Select>
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button size="sm" variant="secondary" onClick={handleClose}>
                        סגור
                    </Button>
                    <Button size="sm" variant="primary" onClick={addItem}>
                        הוספה
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}

export default ModalAddNewItem;