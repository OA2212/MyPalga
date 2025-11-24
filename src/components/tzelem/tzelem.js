import { useEffect, useState } from "react";
import HttpTzelemService from "../../services/httpTzelemService";
import { useParams } from "react-router-dom";
import Navbar from "../navbar/navbar";
import ModalAddNewItem from "./modalAddNewItem";
import Button from 'react-bootstrap/Button';
import ModalEditItem from "./modalEditItem";
import { Spinner, Table } from "react-bootstrap";
import styles from '../tzelem/tzelem.module.css'

function Tzelem() {
    const params = useParams()
    const [tzelemItems, setTzelemItems] = useState([])
    const http = new HttpTzelemService();
    const [showEdit, setShowEdit] = useState(false)
    const [selectedItem, setSelected] = useState({})
    const [isLoading, setLoading] = useState(true)

    function someRequest() { 
        return new Promise(resolve => setTimeout(() => resolve(), 500));
    }

    useEffect(() => {
        const fetchData = async () => {
            try {
                await someRequest();
                const loaderElement = document.querySelector(".loader-container");
                if (loaderElement) {
                    loaderElement.remove();
                    setLoading(false);
                }
                
                const res = await http.getItemsNyTeam(params.teamId);
                setTzelemItems(res.data);
            } catch (error) {
                console.error(error);
                setLoading(false);
            }
        };
        
        fetchData();
    }, [params.teamId]);


    const deleteItem = (id) => {
        http.delete(id).then(res => {
            let index = tzelemItems.findIndex(x => x.id === id)
            const tempItems = [...tzelemItems]
            tempItems.splice(index, 1)
            setTzelemItems(tempItems)
            alert('פריט נמחק')
        })
    }

    const showEditModal = (item) => {
        setSelected(item)
        setShowEdit(true)
    }

    const editItem = (item) => {
        http.put(item.id, item).then(res => {
            let index = tzelemItems.findIndex(x => x.id === item.id)
            const tempItems = [...tzelemItems]
            tempItems[index] = item
            setTzelemItems(tempItems)
            alert('פריט עודכן')
            setShowEdit(false)
        })
    }

    const addItem = (newItem) => {
        http.post(newItem).then((res) => {
            setTzelemItems((prevItems) => [...prevItems, res.data]);
            window.location.reload()
        }).catch(error => { console.log(error) })
    };

    return <div>
        <Navbar></Navbar>
        <Spinner className="loader-container" animation="border" />
        <h1>דוח צל"מ</h1>
        <div className={styles.tzelemsDetails} hidden={isLoading}>
            <Table striped bordered hover size="sm">
                <thead>
                    <tr>
                        <th>עריכה/מחיקה</th>
                        <th>מספר סידורי</th>
                        <th>פריט</th>
                        <th>שם</th>
                    </tr>
                </thead>
                <tbody>
                    {tzelemItems.map(item => {
                        return <tr key={item.id}>
                            <td><Button variant="secondary" size="sm" onClick={() => deleteItem(item.id)}>מחיקה</Button> <Button variant="secondary" size="sm" onClick={() => showEditModal(item)}>עריכה</Button></td>
                            <td>{item.serialNumber}</td>
                            <td>{item.item}</td>
                            <td>{item.soldier !== null ? item.soldier.name : null} {item.user !== null ? item.user.name : null}</td>
                        </tr>
                    })}
                </tbody>
            </Table>
            <ModalAddNewItem teamId={params.teamId} addItem={addItem}></ModalAddNewItem>
            {showEdit === true ? <ModalEditItem setShow={setShowEdit} teamId={params.id} editItem={editItem} itemData={selectedItem}></ModalEditItem> : null}
        </div>
    </div>
}
export default Tzelem;