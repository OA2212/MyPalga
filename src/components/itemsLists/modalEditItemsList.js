import { useEffect, useRef, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import HttpItemsService from "../../services/httpItemsService";


function ModalEditItemsList(props) {
    const [show, setShow] = useState(false);
    const refDescription = useRef(null)
    
    const handleClose = () => {
        setShow(false)
        props.setShowEdit(false)
    };

    const [inputFields, setInputFields] = useState([
        { itemName: '', amount: '' }
    ])


    const addFields = () => {
        let newfield = { itemName: '', amount: '' }
        setInputFields([...inputFields, newfield])
    }

    const handleFormChange = (index, event) => {
        let data = [...inputFields];
        data[index][event.target.name] = event.target.value;
        setInputFields(data);
    }

    const removeFields = (index) => {
        let data = [...inputFields];
        data.splice(index, 1)
        setInputFields(data)
    }

    useEffect(() => {
        setShow(true)
        setInputFields(props.list.items)
    }, [])

    const editList = () => {
        props.deleteList(props.list.id)
        let newInputs = []
        for (let index = 0; index < inputFields.length; index++) {
            const element = inputFields[index];
            const newElement = { itemName: element.itemName, amount: element.amount }
            newInputs.push(newElement)
        }
        const newList = {
            description: refDescription.current.value,
            items: newInputs,
            teamId: props.teamId,
            team: null
        }
        props.addList(newList)
        handleClose()
    }



    return (
        <>
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>עריכת רשמ"צ</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1" >
                            <Form.Label>תיאור</Form.Label>
                            <Form.Control ref={refDescription} defaultValue={props.list.description} type="text" placeholder="הכנס תיאור" autoFocus />
                        </Form.Group>
                        <Form.Group>
                            {inputFields.map((input, index) => {
                                return (
                                    <div key={index}>
                                        <input
                                            name='itemName'
                                            placeholder='שם פריט'
                                            defaultValue={input.itemName}
                                            onChange={event => handleFormChange(index, event)}
                                        />
                                        <input
                                            name='amount'
                                            placeholder='כמות'
                                            defaultValue={input.amount}
                                            onChange={event => handleFormChange(index, event)}
                                        />
                                        <Button onClick={() => removeFields(index)}>Remove</Button>
                                    </div>
                                )
                            })}
                        </Form.Group>
                    </Form>
                    <Button onClick={addFields}>הוסף פריט</Button>
                </Modal.Body>
                <Modal.Footer>
                    <Button size="sm" variant="secondary" onClick={handleClose}>
                        סגור
                    </Button>
                    <Button size="sm" variant="primary" onClick={editList} >
                        עדכן
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}
export default ModalEditItemsList;