import { useEffect, useRef, useState } from "react";
import HttpPracticesService from "../../services/httpPracticesService";
import Navbar from "../navbar/navbar";
import { useParams } from "react-router-dom";
import { format } from "date-fns";
import { Form } from "react-bootstrap";
import ModalAddNewPratice from "./modalAddNewPractice";
import styles from '../practices/practices.module.css'

function Practices() {
    const [practicesData, setPractices] = useState([])
    const params = useParams()
    const httpPractices = new HttpPracticesService();
    useEffect(() => {
        httpPractices.getPraticesOfTeam(params.teamId).then(res => {
            setPractices(res.data)
        }).catch(error=>{
            console.log(error)
        })
    }, [params.teamId])

    const [selectedPractice, setPractice] = useState({})
    const showData = (event) => {
        const selectedValue = JSON.parse(event.target.value);
        console.log(selectedValue)
        setPractice(selectedValue);
    };

    const addPractice = (newPractice) => {
        httpPractices.postData(newPractice).then((res) => {
            setPractices((prevItems) => [...prevItems, res.data]);
            window.location.reload()
        }).catch(error => { console.log(error) })
    }
    return <div>
        <Navbar></Navbar>
        <h1>מד"סים</h1>
        <div className={styles.btnAdd}>
            <ModalAddNewPratice teamId={params.teamId} addPractice={addPractice}></ModalAddNewPratice>
        </div>

        <div className={styles.selectOption}>
            <Form.Select  onChange={showData}>
                <option disabled selected>--בחר אימון--</option>
                {practicesData.map(p => { return <option key={p.id} value={JSON.stringify(p)}>{p.place} {p.description}</option> })}
            </Form.Select>
        </div>


        {selectedPractice && Object.keys(selectedPractice).length !== 0 ?
            <div className={styles.practiceDiv}><div>מיקום: {selectedPractice.place}</div>
                <div>תאריך: {format(new Date(selectedPractice.date), "dd/MM/yy")}</div>
                <div>{selectedPractice.description}</div>
                <div>משתתפים: {selectedPractice.participants && selectedPractice.participants.map(p => { return <div key={p.id} >{p.user !== null ? <div>{p.user.name}</div> : <div>{p.soldier.name}</div>}</div> })}</div>
            </div> : <div></div>}
    </div>
}
export default Practices;