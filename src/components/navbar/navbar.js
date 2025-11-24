import { useNavigate, useParams } from "react-router-dom";
import Button from 'react-bootstrap/Button';
import { ButtonGroup } from "react-bootstrap";
import styles from '../navbar/navbar.module.css'

function Navbar() {
    const userData = JSON.parse(sessionStorage.getItem("myData"))
    const navigate = useNavigate()
    const params = useParams()
    const logout = () => {
        sessionStorage.clear();
        navigate("/")
    }
    const navToTeam = () => {
        if (userData.palgaId && userData.teamId !== undefined)
            navigate("/homepageteam/" + userData.palgaId + '/' + params.teamId)
    }
    const navToPalga = () => {
        navigate("/homepagemp/" + userData.palgaId)
    }

    return <div className={styles.nav}>
        <ButtonGroup size="sm" className="mb-2">
            <Button size="sm" onClick={logout}>התנתקות</Button>
            <Button size="sm" onClick={navToTeam}>עמוד צוות</Button>
            {userData.role === "mp" || userData.role === "smp" ? <Button size="sm" onClick={navToPalga}>עמוד פלוגה</Button> : null}
        </ButtonGroup>
    </div>
}
export default Navbar;