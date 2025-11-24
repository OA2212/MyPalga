import { useEffect, useRef, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import HttpTeamsService from '../../services/httpTeamsService';

function ModalAddNewRequest(props) {
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const refSelectedSoldier = useRef(null)
    const refDescription = useRef(null)
    const refDate = useRef(null)
    const refStatus = useRef(null)
    const [teamData, setTeam] = useState({})
    useEffect(() => {
        const httpTeams = new HttpTeamsService();
        httpTeams.getById(props.teamId).then(res => {
            setTeam(res.data)
            console.log(res.data)
        })
    }, [])

    const addRequest = () => {
        let user_id = null
        let soldier_id = null
        if (JSON.parse(refSelectedSoldier.current.value).pakal !== undefined) {
            soldier_id = JSON.parse(refSelectedSoldier.current.value).id
        } else {
            user_id = JSON.parse(refSelectedSoldier.current.value).id
        }

        const newRequest = {
            date: refDate.current.value,
            description: refDescription.current.value,
            status: refStatus.current.value,
            soldierId: soldier_id,
            soldier: null,
            userId: user_id,
            user: null
        }
        props.addRequest(newRequest)
        handleClose()
    }

    return (
        <>
            <Button size="sm" variant="primary" onClick={handleShow}>
                הוספת בקשה חדשה
            </Button>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>הוספת בקשה חדשה</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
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
                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <Form.Label>תיאור</Form.Label>
                            <Form.Control ref={refDescription} type="text" placeholder="תיאור הבקשה" autoFocus />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1" >
                            <Form.Label>תאריך הגשת הבקשה</Form.Label>
                            <Form.Control ref={refDate} type="date" placeholder="תאריך הגשת הבקשה" autoFocus/>
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <Form.Label>סטטוס בקשה</Form.Label>
                            <Form.Control ref={refStatus} type="text" placeholder="סטטוס הבקשה" autoFocus />
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button size="sm" variant="secondary" onClick={handleClose}>
                        סגור
                    </Button>
                    <Button size="sm" variant="primary" onClick={addRequest}>
                        הוספה
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}

export default ModalAddNewRequest;