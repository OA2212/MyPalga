import axios from "axios";

class HttpMedicalReferralService {
    get() {
        return axios.get('http://localhost:5231/api/MedicalReferrals')
    }
    getByTeamId(id) {
        return axios.get('http://localhost:5231/api/MedicalReferrals/' + id)
    }
    delete(id) {
        return axios.delete('http://localhost:5231/api/MedicalReferrals/' + id)
    }

    put(id, newData) {
        return axios.put('http://localhost:5231/api/MedicalReferrals/'+id, newData)
    }

    post(item) {
        return axios.post('http://localhost:5231/api/MedicalReferrals', item)
    }
}
export default HttpMedicalReferralService;