import axios from "axios";

class HttpTzelemService {
    get() {
        return axios.get('http://localhost:5231/api/Tzelems')
    }
    getItemsNyTeam(id) {
        return axios.get('http://localhost:5231/api/Tzelems/'+id)
    }
    delete(id) {
        return axios.delete('http://localhost:5231/api/Tzelems/' + id)
    }

    put(id, newData) {
        return axios.put('http://localhost:5231/api/Tzelems/' + id, newData)
    }

    post(item) {
        return axios.post('http://localhost:5231/api/Tzelems/',item)
    }
}
export default HttpTzelemService;