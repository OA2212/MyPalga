import { useEffect, useState } from "react";
import Navbar from "../navbar/navbar";
import { useParams } from "react-router-dom";
import HttpShootingService from "../../services/httpShootingService";
import ModalAddNewShootingDay from "./modalAddNewShootingDay";
import { format } from "date-fns";
import { Form } from "react-bootstrap";
import styles from '../shooting/shooting.module.css'

function Shooting() {
    const [shootingData, setShooting] = useState([])
    const params = useParams()
    const httpShooting = new HttpShootingService();
    useEffect(() => {
        httpShooting.getByTeamId(params.teamId).then(res => {
            setShooting(res.data)
        }).catch(error => {
            console.log(error)
        })
    }, [])

    const [SelectedShootingDay, setSelectedShootingDay] = useState({})
    const showData = (event) => {
        const selectedValue = JSON.parse(event.target.value);
        console.log(selectedValue)
        setSelectedShootingDay(selectedValue);
    };

    const addShootingDay = (newPractice) => {
        httpShooting.postData(newPractice).then((res) => {
            setShooting((prevItems) => [...prevItems, res.data]);
            window.location.reload()
        }).catch(error => { console.log(error) })
    }
    return <div>
        <Navbar></Navbar>
        <h1>ירי</h1>
        <div className={styles.btnAdd}>
            <ModalAddNewShootingDay teamId={params.teamId} addShootingDay={addShootingDay}></ModalAddNewShootingDay>
        </div>

        <div className={styles.selectOption}>
            <Form.Select onChange={showData}>
                <option disabled selected>--בחר אימון ירי--</option>
                {shootingData.map(s => { return <option key={s.id} value={JSON.stringify(s)}>{s.place} - {format(new Date(s.date), "dd/MM/yy")}</option> })}
            </Form.Select>
        </div>


        {SelectedShootingDay && Object.keys(SelectedShootingDay).length !== 0 ?
            <div className={styles.shootingDetails}><div>מיקום: {SelectedShootingDay.place}</div>
                <div>תאריך: {format(new Date(SelectedShootingDay.date), "dd/MM/yy")}</div>
                <div>{SelectedShootingDay.description}</div>
                <div>משתתפים: {SelectedShootingDay.participants && SelectedShootingDay.participants.map(p => { return <div key={p.id} >{p.user !== null ? <div>{p.user.name}</div> : <div>{p.soldier.name}</div>}</div> })}</div>
            </div> : <div></div>}
    </div>
}
export default Shooting;