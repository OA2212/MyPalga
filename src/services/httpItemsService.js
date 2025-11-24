import axios from "axios";

class HttpItemsService {
    get() {
        return axios.get('http://localhost:5231/api/Items')
    }
    getByTeamId(id) {
        return axios.get('http://localhost:5231/api/Items/' + id)
    }
    delete(id) {
        return axios.delete('http://localhost:5231/api/Items/' + id)
    }

    put(id, newData) {
        return axios.put('http://localhost:5231/api/Items/' + id, newData)
    }

    post(item) {
        return axios.post('http://localhost:5231/api/Items', item)
    }
}
export default HttpItemsService;