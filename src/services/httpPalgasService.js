import axios from "axios";

class HttpPalgasService {
    get() {
        return axios.get('http://localhost:5231/api/palgas')
    }
    delete(id) {
        return axios.delete('http://localhost:5231/api/palgas/' + id)
    }

    put(id, newData) {
        return axios.put('http://localhost:5231/api/palgas/' + id, newData)
    }

    post(item) {
        return axios.post('http://localhost:5231/api/palgas',item)
    }
}
export default HttpPalgasService;