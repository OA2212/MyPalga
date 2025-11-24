import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import HttpTeamsService from "../../services/httpTeamsService";
import Navbar from "../navbar/navbar";
import { Button } from "react-bootstrap";
import styles from '../homePageTeam/homePageTeam.module.css'

function HomePageTeam() {
    const navigate = useNavigate()
    const params = useParams()
    const userData = JSON.parse(sessionStorage.getItem("myData"))

    const navToPractices = () => {
        navigate('/practices/' + teamData.palgaId + '/' + teamData.id)
    }

    const navToTzelem = () => {
        navigate('/tzelem/' + teamData.palgaId + '/' + teamData.id)
    }

    const navToTash = () => {
        navigate('/tash/' + teamData.palgaId + '/' + teamData.id)
    }

    const navToMedicalReferral = () => {
        navigate('/medicalReferral/' + teamData.palgaId + '/' + teamData.id)
    }

    const navToShooting = () => {
        navigate('/shooting/' + teamData.palgaId + '/' + teamData.id)
    }

    const navToItemsLists = () => {
        navigate('/itemslists/' + teamData.palgaId + '/' + teamData.id)
    }

    const navToSchedules = () => {
        navigate('/schedules/' + teamData.palgaId)
    }

    const [teamData, setTeam] = useState({})
    useEffect(() => {
        const httpTeams = new HttpTeamsService();
        httpTeams.getById(params.teamId).then(res => {
            setTeam(res.data)
        })
    }, [])
    return <div>
        <Navbar></Navbar>
        <h1> צוות {teamData.teamName}</h1>
        <h6>{userData.name} שלום</h6>

        <div className={styles.btns}>
            <Button size="sm" onClick={() => navToPractices()}>מד"סים</Button>
            <Button size="sm" onClick={() => navToTzelem()}>דוח צל"מ</Button>
            <Button size="sm" onClick={() => navToTash()}>ת"ש</Button>
            <Button size="sm" onClick={() => navToMedicalReferral()}>הפניות</Button>
            <Button size="sm" onClick={() => navToShooting()}>ירי</Button>
            <Button size="sm" onClick={() => navToItemsLists()}>רשימות ציוד</Button>
            <Button size="sm" onClick={() => navToSchedules()}>לו״זים</Button>
        </div>

        <div>
            <h3>רשימת לוחמים</h3>
            <div className={styles.soldiersDetails} >
                {teamData.soldiers && teamData.soldiers.map((s) => (<div key={s.id} >{s.name} - {s.pakal}</div>))}
            </div>
        </div>


    </div>
}
export default HomePageTeam;