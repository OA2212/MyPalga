import { useEffect, useState } from "react";
import Navbar from "../navbar/navbar";
import HttpTashService from "../../services/httpTashService";
import { useParams } from "react-router-dom";
import { Form, Spinner } from "react-bootstrap";
import { format } from "date-fns";
import ModalAddNewRequest from "./modalAddNewRequest";
import ModalEditRequest from "./modalEditRequest";
import styles from '../tash/tash.module.css'


function Tash() {
    const params = useParams()
    const [tashRequests, setTashRequests] = useState([])
    const httpTash = new HttpTashService()
    const [isLoading, setLoading] = useState(true)


    function someRequest() {
        return new Promise(resolve => setTimeout(() => resolve(), 1000));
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
                const res = await httpTash.getByTeamId(params.teamId)
                setTashRequests(res.data)
            }

            catch (error) {
                console.error(error);
                setLoading(false);
            }
        };
        fetchData();
    }, [params.teamId])

    const [selectedRequest, setSelectedRequest] = useState({})
    const showData = (event) => {
        const selectedValue = JSON.parse(event.target.value);
        console.log(selectedValue)
        setSelectedRequest(selectedValue);
    };

    const addRequest = (newRequest) => {
        httpTash.post(newRequest).then((res) => {
            setTashRequests((prevItems) => [...prevItems, res.data]);
            window.location.reload()
        }).catch(error => { console.log(error) })
    }

    const editRequest = (newRequest) => {
        httpTash.put(newRequest.id, newRequest).then((res) => {
            setTashRequests((prevItems) => [...prevItems, res.data]);
            window.location.reload()
        }).catch(error => { console.log(error) })
    }

    return <div>
        <Navbar></Navbar>
        <h1>בקשות ת"ש</h1>
        <div className={styles.btnAdd}>
            <ModalAddNewRequest teamId={params.teamId} addRequest={addRequest}></ModalAddNewRequest>
        </div>
        <Spinner className="loader-container" animation="border" />
        <div className={styles.label}>
            <label className={styles.label}>בטיפול:</label>
        </div>
        <Form.Select onChange={showData}>
            <option disabled selected>--בחר בקשה--</option>
            {tashRequests.map(r => { return <option key={r.id} value={JSON.stringify(r)}>{r.soldier!==null? r.soldier.name: r.user.name} {format(new Date(r.date), "dd/MM/yy")}</option> })}
        </Form.Select>

        {selectedRequest && Object.keys(selectedRequest).length !== 0 ?
            <div className={styles.tashDiv}><div>שם:{selectedRequest.soldier !== null ? selectedRequest.soldier.name : selectedRequest.user.name}</div>
                <div>תאריך: {format(new Date(selectedRequest.date), "dd/MM/yy")}</div>
                <div>תיאור: {selectedRequest.description}</div>
                <div>סטטוס בקשה:{selectedRequest.status}</div>
                <div><ModalEditRequest editRequest={editRequest} request={selectedRequest}></ModalEditRequest></div>
            </div> : <div></div>}
    </div>
}
export default Tash;