import { useRef, useState } from "react"
import { Button } from "react-bootstrap"
import DatePicker, { DateObject, getAllDatesInRange } from "react-multi-date-picker"
import DatePanel from "react-multi-date-picker/plugins/date_panel"
import { useNavigate, useParams } from "react-router-dom"
import HttpSchedulesService from "../../services/httpSchedulesService"
import { format } from "date-fns"
import style from '../schedules/createNewSchedule.module.css'

function CreateNewSchedule(props) {
    const params = useParams()
    const navigate = useNavigate()
    const refDescription = useRef(null)
    const [dates, setDates] = useState([])
    const [allDates, setAllDates] = useState([])
    const httpSchedulesService = new HttpSchedulesService()

    const [inputFields, setInputFields] = useState([
        [{ time: '', title: '', description: '', inChargeOf: '' }],
        [{ time: '', title: '', description: '', inChargeOf: '' }],
        [{ time: '', title: '', description: '', inChargeOf: '' }],
        [{ time: '', title: '', description: '', inChargeOf: '' }],
        [{ time: '', title: '', description: '', inChargeOf: '' }],
        [{ time: '', title: '', description: '', inChargeOf: '' }],
        [{ time: '', title: '', description: '', inChargeOf: '' }]
    ])

    const addFields = (index) => {
        let newfield = { time: '', title: '', description: '', inChargeOf: '' }
        let tempArr = [...inputFields]
        tempArr[index].push(newfield)
        setInputFields(tempArr)
    }

    const handleFormChange = (dateIndex, inputIndex, event) => {
        let data = [...inputFields];
        if (event.target.name === 'time') {
            const [hours, minutes] = event.target.value.split(':');
            const currentDate = new Date(allDates[dateIndex].year, allDates[dateIndex].month.index, allDates[dateIndex].day, Number(hours), Number(minutes));
            data[dateIndex][inputIndex][event.target.name] = currentDate
        } else {
            data[dateIndex][inputIndex][event.target.name] = event.target.value;
        }
        setInputFields(data);
    }

    const removeFields = (dateIndex, inputIndex) => {
        let data = [...inputFields];
        data[dateIndex].splice(inputIndex, 1)
        setInputFields(data)
    }

    const submit = () => {
        const temparr = []
        allDates.forEach((element, index) => {
            temparr.push({ date: format(new Date(element.format()), "yyyy-MM-dd"), missions: inputFields[index] })
        });

        const schedule = {
            description: refDescription.current.value,
            days: temparr,
            palgaId: params.palgaId,
            palga: null
        }
        console.log(schedule)
        httpSchedulesService.postData(schedule).then(res => {
            navigate("/Schedules/" + params.palgaId)
        }).catch(error => {
            console.log(error)
        })
    }

    function navBack() {
        navigate("/Schedules/" + params.palgaId)
    }

    return <div className={style.main}>
        <Button className={style.backBtn} size="sm" variant="primary" onClick={navBack}>חזרה ללו"זים</Button>
        <h1>יצירת לו״ז חדש</h1>
        <form>
            <div className={style.scheduleHeader}>
                <div></div>
                <div><input type="text" ref={refDescription} placeholder="תיאור הלו״ז" /></div>
                <div>
                    בחר תאריכים:
                    <br></br>
                    <DatePicker
                        range
                        calendarPosition="bottom-left"
                        fixMainPosition
                        value={dates}
                        onChange={dateObjects => {
                            setDates(dateObjects)
                            setAllDates(getAllDatesInRange(dateObjects))
                        }}
                        plugins={[
                            <DatePanel eachDaysInRange />
                        ]}
                    />
                </div>
            </div>
            {allDates && allDates.length > 0 ? <div className={style.inputDay}> {allDates.map((date, dateIndex) => (
                <div className={style.inputs}>
                    <div key={dateIndex}><h5>{date.format()}</h5>
                        <div>{inputFields[dateIndex].map((input, inputIndex) => {
                            return (
                                <div className={style.mission} key={inputIndex}>
                                    <input
                                        required
                                        name='title'
                                        placeholder='שם משימה'
                                        defaultValue={input.title}
                                        onChange={event => handleFormChange(dateIndex, inputIndex, event)}
                                    />
                                    <input
                                        required
                                        type="time"
                                        name='time'
                                        placeholder='בחר שעה'
                                        defaultValue={input.time}
                                        onChange={event => handleFormChange(dateIndex, inputIndex, event)}
                                    />
                                    <input
                                        required
                                        name='description'
                                        placeholder='תיאור'
                                        defaultValue={input.description}
                                        onChange={event => handleFormChange(dateIndex, inputIndex, event)}
                                    />
                                    <input
                                        required
                                        name='inChargeOf'
                                        placeholder='אחריות/ מעביר'
                                        defaultValue={input.inChargeOf}
                                        onChange={event => handleFormChange(dateIndex, inputIndex, event)}
                                    />

                                    <Button onClick={() => removeFields(dateIndex, inputIndex)}>מחיקה</Button>
                                </div>
                            )
                        })}
                            <Button className={style.btnAddMission} onClick={() => addFields(dateIndex)}>הוסף משימה</Button>
                        </div>
                    </div>
                </div>))}
                <div className={style.saveBtn}>
                    <Button className={style.saveBtn} variant="danger" onClick={submit} >
                        שמור רשמ"צ
                    </Button>
                </div>
            </div> : null}
        </form>
    </div>
}

export default CreateNewSchedule;