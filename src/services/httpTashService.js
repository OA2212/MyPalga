import axios from "axios";

class HttpTashService {
    get() {
        return axios.get('http://localhost:5231/api/Tashes')
    }
    getByTeamId(id) {
        return axios.get('http://localhost:5231/api/Tashes/' + id)
    }
    delete(id) {
        return axios.delete('http://localhost:5231/api/Tashes/' + id)
    }

    put(id, newData) {
        return axios.put('http://localhost:5231/api/Tashes/' + id, newData)
    }

    post(item) {
        return axios.post('http://localhost:5231/api/Tashes', item)
    }
}
export default HttpTashService;