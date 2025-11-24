import axios from "axios";

class HttpMissionsService {
    get() {
        return axios.get('http://localhost:5231/api/Missions')
    }
    getByPalgaId(id) {
        return axios.get('http://localhost:5231/api/Missions/'+id)
    }

    delete(id) {
        return axios.delete('http://localhost:5231/api/Missions/' + id)
    }

    put(id, newData) {
        return axios.put('http://localhost:5231/api/Missions/' + id, newData)
    }

    post(item) {
        return axios.post('http://localhost:5231/api/Missions', item)
    }
    async postData(item) {
        try {
            const response = await axios.post('http://localhost:5231/api/Missions', item);
            console.log('sucess')
            return response
        } catch (error) {
            console.error(error)
        }
    }
}
export default HttpMissionsService;