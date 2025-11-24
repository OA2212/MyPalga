import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function NoAccess() {

    const navigate = useNavigate()

    function navTo() {
        const myData = JSON.parse(sessionStorage.getItem("myData"));
        if (myData.role === 'mp' || myData.role === 'smp') {
            navigate('/homepagemp/' + myData.palgaId)
        }
        else {
            navigate('/homepageteam/' + myData.palgaId + '/' + myData.teamId)
        }
    }
    return <div>
        <h3>אין לך גישה לדף זה</h3>
        <Button onClick={navTo}>חזרה לעמוד הבית</Button>
    </div>
}
export default NoAccess;