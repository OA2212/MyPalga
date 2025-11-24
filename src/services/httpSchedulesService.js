import axios from "axios";

class HttpSchedulesService {
    get() {
        return axios.get('http://localhost:5231/api/Schedules')
    }
    getByPalgaId(id) {
        return axios.get('http://localhost:5231/api/Schedules/'+id)
    }

    delete(id) {
        return axios.delete('http://localhost:5231/api/Schedules/' + id)
    }

    put(id, newData) {
        return axios.put('http://localhost:5231/api/Schedules/' + id, newData)
    }

    post(item) {
        return axios.post('http://localhost:5231/api/Schedules', item)
    }
    async postData(item) {
        try {
            const response = await axios.post('http://localhost:5231/api/Schedules', item);
            console.log('sucess')
            return response
        } catch (error) {
            console.error(error)
        }
    }
}
export default HttpSchedulesService;