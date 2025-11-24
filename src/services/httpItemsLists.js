import axios from "axios";

class HttpItemsListsService {
    get() {
        return axios.get('http://localhost:5231/api/ItemsLists')
    }
    getByTeamId(id) {
        return axios.get('http://localhost:5231/api/ItemsLists/' + id)
    }
    delete(id) {
        return axios.delete('http://localhost:5231/api/ItemsLists/' + id)
    }

    put(id, newData) {
        return axios.put('http://localhost:5231/api/ItemsLists/' + id, newData)
    }

    post(item) {
        return axios.post('http://localhost:5231/api/ItemsLists', item)
    }
    async postData(item) {
        try {
            const response = await axios.post('http://localhost:5231/api/ItemsLists', item);
            console.log('sucess')
            return response
        } catch (error) {
            console.error(error)
        }
    }
}
export default HttpItemsListsService;