import axios from "axios";

class HttpPracticesService {
    get() {
        return axios.get('http://localhost:5231/api/practices')
    }
    getPraticesOfTeam(id) {
        return axios.get('http://localhost:5231/api/practices/' + id)
    }
    delete(id) {
        return axios.delete('http://localhost:5231/api/practices/' + id)
    }

    put(id, newData) {
        return axios.put('http://localhost:5231/api/practices/' + id, newData)
    }

    post(item) {
        return axios.post('http://localhost:5231/api/practices', item)
    }
    async postData(item) {
        try {
            const response = await axios.post('http://localhost:5231/api/practices', item);
            console.log('sucess')
            return response
        } catch (error) {
            console.error(error)
        }
    }
}
export default HttpPracticesService;