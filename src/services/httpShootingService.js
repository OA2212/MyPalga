import axios from "axios";

class HttpShootingService {
    get() {
        return axios.get('http://localhost:5231/api/Shootings')
    }
    getByTeamId(id) {
        return axios.get('http://localhost:5231/api/Shootings/' + id)
    }
    delete(id) {
        return axios.delete('http://localhost:5231/api/Shootings/' + id)
    }

    put(id, newData) {
        return axios.put('http://localhost:5231/api/Shootings/' + id, newData)
    }

    post(item) {
        return axios.post('http://localhost:5231/api/Shootings',item)
    }
    async postData(item) {
        try {
          const response = await axios.post('http://localhost:5231/api/Shootings/',item);
          console.log('sucess'); // Handle the response data
          return response
        } catch (error) {
          console.log(error); // Handle the error
        }
      }
}
export default HttpShootingService;