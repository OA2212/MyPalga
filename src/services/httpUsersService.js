import axios from "axios";

class HttpUsersService {
    get() {
        return axios.get('http://localhost:5231/api/users')
    }
    delete(id) {
        return axios.delete('http://localhost:5231/api/users/' + id)
    }

    put(id, newData) {
        return axios.put('http://localhost:5231/api/users/' + id, newData)
    }

    post(item) {
        return axios.post('http://localhost:5231/api/users',item)
    }
    login(item) {
        return axios.post('http://localhost:5231/api/Users/Login',item)
    }
}
export default HttpUsersService;