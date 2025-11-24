import { Button, Form, Table } from "react-bootstrap";
import Navbar from "../navbar/navbar";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import HttpItemsListsService from "../../services/httpItemsLists";
import ModalAddNewItemsList from "./modalAddNewItemsList";
import HttpItemsService from "../../services/httpItemsService";
import ModalEditItemsList from "./modalEditItemsList";
import styles from '../itemsLists/itemsLists.module.css'

function ItemsLists() {
    const params = useParams()
    const [lists, setLists] = useState([])
    const [showEdit, setShowEdit] = useState(false)

    const httpItemsLists = new HttpItemsListsService()
    useEffect(() => {
        httpItemsLists.getByTeamId(params.teamId).then(res => {
            setLists(res.data)
        })
    }, [params.teamId])

    const [SelectedList, setSelectedList] = useState({})
    const showData = (event) => {
        const selectedValue = JSON.parse(event.target.value);
        console.log(selectedValue)
        setSelectedList(selectedValue);
    };

    const addList = (newList) => {
        console.log(newList)
        httpItemsLists.postData(newList).then(res => {
            const tempLists = [...lists]
            tempLists.push(newList)
            setLists(tempLists)
            window.location.reload()
        })
    }

    const deleteList = async (id) => {
        try {
            const httpItems = new HttpItemsService();

            await Promise.all(SelectedList.items.map(element => httpItems.delete(element.id)));

            await httpItemsLists.delete(id);

            const updatedLists = lists.filter(x => x.id !== id);
            setLists(updatedLists);
            window.location.reload()

        } catch (error) {
            console.log(error);
        }
    }

    // const editList = (item) => {
    //     httpItemsLists.put(item.id, item).then(res => {
    //         const index = lists.findIndex(x => x.id === item.id)
    //         let tempItems = [...lists]
    //         tempItems[index] = item
    //         setLists(tempItems)
    //         window.location.reload()
    //     })
    // }

    const showEditModal = () => {
        setShowEdit(true)
    }

    return <div>
        <Navbar></Navbar>
        <h1>רשימות ציוד</h1>
        <div className={styles.btnAdd}>
            <ModalAddNewItemsList teamId={params.teamId} addList={addList}></ModalAddNewItemsList>
        </div>

        <Form.Select onChange={showData}>
            <option disabled selected>--בחר אימון ירי--</option>
            {lists.map(l => { return <option key={l.id} value={JSON.stringify(l)}>{l.description}</option> })}
        </Form.Select>

        {SelectedList && Object.keys(SelectedList).length !== 0 ?
            <div className={styles.listDiv}>
                <div>{SelectedList.description}</div>
                <Table striped>
                    <thead>
                        <tr>
                            <th>כמות</th>
                            <th>פריט</th>
                        </tr>
                    </thead>
                    <tbody>
                        {SelectedList.items && SelectedList.items.map(item => {
                            return <tr key={item.id}>
                                <td>{item.amount}</td>
                                <td>{item.itemName}</td>
                            </tr>
                        })}
                    </tbody>
                </Table>
                <div>{SelectedList.participants && SelectedList.items.map(item => { return <div key={item.id}></div> })}</div>
                <div><Button onClick={() => deleteList(SelectedList.id)}>מחיקה</Button><Button onClick={() => showEditModal()}>עריכה</Button></div>
                {showEdit === true ? <ModalEditItemsList setShowEdit={setShowEdit} deleteList={deleteList} teamId={params.teamId} addList={addList} list={SelectedList}></ModalEditItemsList> : null}

            </div> : <div></div>}

    </div>
}
export default ItemsLists;