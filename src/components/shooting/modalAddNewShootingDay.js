import { useEffect, useRef, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import Multiselect from 'multiselect-react-dropdown';
import HttpTeamsService from '../../services/httpTeamsService';

function ModalAddNewShootingDay(props) {
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    
    const refPlace = useRef(null)
    const refDescription = useRef(null)
    const refDate = useRef(null)
    const [teamData, setTeam] = useState({})
    const [selectedSoldiers, setSelectedSoldiers] = useState([]);
    const [selectedUsers, setSelectedUsers] = useState([]);
    
    useEffect(() => {
        const httpTeams = new HttpTeamsService();
        httpTeams.getById(props.teamId).then(res => {
            setTeam(res.data)
        })
    }, [])

    const addPractice = () => {
        const participants = []
        selectedSoldiers.forEach(element => {
            participants.push({ userId: null, user: null, soldierId: element.id, soldier: null, practice: null })
        });
        selectedUsers.forEach(element => {
            participants.push({ userId: element.id, user: null, soldierId: null, soldier: null, practice: null })
        });
        const newPractice = {
            place: refPlace.current.value,
            description: refDescription.current.value,
            date: refDate.current.value,
            teamId: props.teamId,
            team: null,
            participants: participants
        }
        props.addShootingDay(newPractice)
        handleClose()
    }

    return (
        <>
            <Button size="sm" variant="primary" onClick={handleShow}>
                הוספת אימון ירי חדש
            </Button>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>הוספת אימון ירי חדש</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <Form.Label>מיקום</Form.Label>
                            <Form.Control ref={refPlace} type="text" placeholder="מיקום האימון" autoFocus />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1" >
                            <Form.Label>תיאור</Form.Label>
                            <Form.Control ref={refDescription} type="textarea" placeholder="תיאור האימון" autoFocus />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1" >
                            <Form.Label>תאריך</Form.Label>
                            <Form.Control ref={refDate} type="date" placeholder="בחר תאריך" autoFocus />
                        </Form.Group>
                        <label>משתתפים</label>
                        <label>לוחמים</label>
                        <Multiselect options={teamData.soldiers}
                            selectedValues={selectedSoldiers}
                            onSelect={(selectedList) => setSelectedSoldiers(selectedList)}
                            onRemove={(selectedList) => setSelectedSoldiers(selectedList)}
                            displayValue="name"
                            showCheckbox
                        />
                        <label>מפקדים</label>
                        <Multiselect options={teamData.users}
                            selectedValues={selectedUsers}
                            onSelect={(selectedList) => setSelectedUsers(selectedList)}
                            onRemove={(selectedList) => setSelectedUsers(selectedList)}
                            displayValue="name"
                            showCheckbox
                        />
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button size="sm" variant="secondary" onClick={handleClose}>
                        סגור
                    </Button>
                    <Button size="sm" variant="primary" onClick={addPractice} >
                        הוספה
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}
export default ModalAddNewShootingDay;