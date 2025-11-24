import { useNavigate } from "react-router-dom";
import Navbar from "../navbar/navbar";
import { Button } from "react-bootstrap";
import styles from '../homePageMP/homePageMP.module.css'

function HomePageMP() {
    const navigate = useNavigate()
    const userData = JSON.parse(sessionStorage.getItem("myData"))

    const navTo = (id) => {
        navigate("/homepageteam/" + userData.palgaId + '/' + id)
    }


    return <div>
        <Navbar></Navbar>
        <h1>עמוד פלגה</h1>
        <h6>שלום {userData.name}</h6>
        <div className={styles.btns}>
            <Button size="sm" onClick={() => navTo(4)}>צוות חוד</Button>
            <Button size="sm" onClick={() => navTo(1)}>צוות לת"ק</Button>
            <Button size="sm" onClick={() => navTo(2)}>צוות נשק</Button>
        </div>

        <div>
            <label>סטטסיטיקה שבועית - מד״סים</label>
        </div>

    </div>
}
export default HomePageMP; 