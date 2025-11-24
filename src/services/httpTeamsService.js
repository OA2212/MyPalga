import axios from "axios";

class HttpTeamsService {
    get() {
        return axios.get('http://localhost:5231/api/teams')
    }
    getById(id) {
        return axios.get('http://localhost:5231/api/teams/'+id)
    }
    delete(id) {
        return axios.delete('http://localhost:5231/api/teams/' + id)
    }

    put(id, newData) {
        return axios.put('http://localhost:5231/api/teams/' + id, newData)
    }

    post(item) {
        return axios.post('http://localhost:5231/api/teams',item)
    }
}
export default HttpTeamsService;