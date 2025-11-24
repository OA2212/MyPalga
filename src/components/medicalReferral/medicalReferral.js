import { useEffect, useState } from "react";
import Navbar from "../navbar/navbar";
import { useParams } from "react-router-dom";
import { Button, Table } from "react-bootstrap";
import HttpMedicalReferralService from "../../services/httpMediacalReferral";
import { format } from "date-fns";
import ModalAddNewReferral from "./modalAddNewReferral";
import ModalEditReferral from "./modalEditReferral";
import styles from '../medicalReferral/medicalReferral.module.css'


function MedicalReferral() {
    const params = useParams()
    const [medicalReferrals, setmedicalReferrals] = useState([])
    const httpMedicalReferrals = new HttpMedicalReferralService() 
    const [selectedItem, setSelected] = useState({})
    const [showEdit , setShowEdit] = useState(false)

    useEffect(() => {
        httpMedicalReferrals.getByTeamId(params.teamId).then(res => {
            setmedicalReferrals(res.data)
        }).catch(error => { console.log(error) })
    }, [])

    const showEditModal = (item)=>{
        setSelected(item)
        setShowEdit(true)
    }

    const deleteItem = (id)=>{
        httpMedicalReferrals.delete(id).then(res=>{
            let index = medicalReferrals.findIndex(x=>x.id===id)
            const tempItems = [...medicalReferrals]
            tempItems.splice(index,1)
            setmedicalReferrals(tempItems)
            alert('פריט נמחק')
        })
    }

    const addReferral = (newReferral) => {
        httpMedicalReferrals.post(newReferral).then((res) => {
            setmedicalReferrals((prevItems) => [...prevItems, res.data]);
            window.location.reload()
        }).catch(error => { console.log(error) })
    }

    const editReferral = (newReferral) => {
        httpMedicalReferrals.put(newReferral.id, newReferral).then((res) => {
            let index = medicalReferrals.findIndex(x=>x.id===newReferral.id)
            const tempItems = [...medicalReferrals]
            tempItems[index] =newReferral            
            setmedicalReferrals(tempItems);
        }).catch(error => { console.log(error) })
    }

    return <div>
        <Navbar></Navbar>
        <h1>הפניות</h1>
        <div className={styles.referralsDiv}>
            <Table striped bordered hover size="sm">
                <thead>
                    <tr>
                        <th>עריכה/מחיקה</th>
                        <th>מיקום</th>
                        <th>תיאור</th>
                        <th>שעה</th>
                        <th>תאריך</th>
                        <th>שם</th>
                    </tr>
                </thead>
                <tbody>
                    {medicalReferrals.map(item => {
                        return <tr key={item.id}>
                            <td><Button variant="secondary" size="sm" onClick={()=>deleteItem(item.id)}>מחיקה</Button> <Button variant="secondary" size="sm" onClick={()=>showEditModal(item)}>עריכה</Button></td>
                            <td>{item.place}</td>
                            <td>{item.description}</td>
                            <td>{format(new Date(item.date), "HH:mm")}</td>
                            <td>{format(new Date(item.date), "dd/MM/yy")}</td>
                            <td>{item.soldier !== null ? item.soldier.name : null} {item.user !== null ? item.user.name : null}</td>
                        </tr>
                    })}
                </tbody>
            </Table>
            <ModalAddNewReferral teamId={params.teamId} addReferral={addReferral}></ModalAddNewReferral>
            {showEdit === true ? <ModalEditReferral setShow={setShowEdit} teamId={params.id} editReferral={editReferral} referral={selectedItem}></ModalEditReferral> : null}
        </div>
    </div>
}
export default MedicalReferral;