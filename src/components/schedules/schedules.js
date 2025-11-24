import { Button, Form, Table } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom"
import Navbar from "../navbar/navbar";
import HttpSchedulesService from "../../services/httpSchedulesService";
import { useEffect, useState } from "react";
import { format } from "date-fns";
import styles from '../schedules/schedules.module.css'
import HttpMissionsService from "../../services/httpMissionssService";
import HttpDaysService from "../../services/httpDaysService";

function Schedules(props) {
    const navigate = useNavigate();
    const params = useParams()
    const [schedulesData, setSchedules] = useState([])
    const httpSchedulesService = new HttpSchedulesService()
    useEffect(() => {
        httpSchedulesService.getByPalgaId(params.palgaId).then(res => {
            setSchedules(res.data)
        }).catch(error => {
            console.log(error)
        })
    }, [params.teamId])

    function navToCreate() {
        navigate("/createNewSchedule/" + params.palgaId)
    }

    const [selectedSchedule, setSchedule] = useState({})
    const showData = (event) => {
        const selectedValue = JSON.parse(event.target.value);
        console.log(selectedValue)
        setSchedule(selectedValue);
    };

    const deleteSchedule = ()=>{
        const httpMissionsService = new HttpMissionsService()
        const httpDaysService = new HttpDaysService()
        selectedSchedule.days.forEach(day => {
            day.missions.forEach(mission => {
                httpMissionsService.delete(mission.id)
            });
            httpDaysService.delete(day.id)
        });
        httpSchedulesService.delete(selectedSchedule.id)
    }

    return <div>
        <Navbar></Navbar>
        <h1>לו״זים</h1>
        <div className={styles.btnAdd}>
            <Button size="sm" onClick={navToCreate}>יצירת לו״ז חדש</Button>
        </div>

        <div >
            <Form.Select onChange={showData}>
                <option disabled selected>--בחר אימון--</option>
                {schedulesData.map(p => { return <option key={p.id} value={JSON.stringify(p)}>{p.description}</option> })}
            </Form.Select>
        </div>


        {selectedSchedule && Object.keys(selectedSchedule).length !== 0 ?
            <div className={styles.listDiv}>
                <h2>{selectedSchedule.description}</h2>
                <Button onClick={deleteSchedule}>מחיקה</Button>
                {selectedSchedule.days.map(day => {
                    return <div key={day.id}>
                        <h5>{format(new Date(day.date), "dd/MM/yy")}</h5>
                        <Table striped>
                        <thead>
                            <tr>
                                <th>תיאור</th>
                                <th>אחריות/ מעביר</th>
                                <th>שם</th>
                                <th>שעה</th>
                            </tr>
                        </thead>
                        <tbody>
                            {day.missions && day.missions.map(mission => {
                                return <tr key={mission.id}>
                                    <td>{mission.description}</td>
                                    <td>{mission.inChargeOf}</td>
                                    <td>{mission.title}</td>
                                    <td>{format(new Date(mission.time), "HH:mm")}</td>
                                </tr>
                            })}
                        </tbody>
                    </Table>
                    </div>
                })}
            </div> : <div></div>}
    </div>
}

export default Schedules