import axios from "axios";

class HttpSoldiersService {
    get() {
        return axios.get('http://localhost:5231/api/soldiers')
    }
    delete(id) {
        return axios.delete('http://localhost:5231/api/soldiers/' + id)
    }

    put(id, newData) {
        return axios.put('http://localhost:5231/api/soldiers/' + id, newData)
    }

    post(item) {
        return axios.post('http://localhost:5231/api/soldiers',item)
    }
}
export default HttpSoldiersService;