import { useRef, useState } from "react"
import { Button, Form, Modal } from "react-bootstrap"

function ModalAddNewItemsList(props) {
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const refDescription = useRef(null)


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

    const submit = () => {
        const newList = {
            description: refDescription.current.value,
            items: inputFields,
            teamId: props.teamId,
            team: null
        }
        props.addList(newList)
        handleClose()
    }
    return <>
        <Button size="sm" variant="primary" onClick={handleShow}>
            הוספת רשמ"צ חדש
        </Button>

        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>הוספת רשמ"צ חדש</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1" >
                        <Form.Label>תיאור</Form.Label>
                        <Form.Control ref={refDescription} type="text" placeholder="הכנס תיאור" autoFocus />
                    </Form.Group>
                    <Form.Group>
                        {inputFields.map((input, index) => {
                            return (
                                <div key={index}>
                                    <input
                                        name='itemName'
                                        placeholder='שם פריט'
                                        defaultValuevalue={input.item}
                                        onChange={event => handleFormChange(index, event)}
                                    />
                                    <input
                                        name='amount'
                                        placeholder='כמות'
                                        defaultValuevalue={input.amount}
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
                <Button size="sm" variant="primary" onClick={submit} >
                    שמור רשמ"צ
                </Button>
            </Modal.Footer>
        </Modal>
    </>
}

export default ModalAddNewItemsList;