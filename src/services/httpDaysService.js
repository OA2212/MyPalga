import axios from "axios";

class HttpDaysService {
    get() {
        return axios.get('http://localhost:5231/api/Days')
    }
    getByPalgaId(id) {
        return axios.get('http://localhost:5231/api/Days/'+id)
    }

    delete(id) {
        return axios.delete('http://localhost:5231/api/Days/' + id)
    }

    put(id, newData) {
        return axios.put('http://localhost:5231/api/Days/' + id, newData)
    }

    post(item) {
        return axios.post('http://localhost:5231/api/Days', item)
    }
    async postData(item) {
        try {
            const response = await axios.post('http://localhost:5231/api/Days', item);
            console.log('sucess')
            return response
        } catch (error) {
            console.error(error)
        }
    }
}
export default HttpDaysService;