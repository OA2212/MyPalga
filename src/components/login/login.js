import { useEffect, useState } from 'react';
import HttpUsersService from '../../services/httpUsersService';
import { useNavigate } from 'react-router-dom';
import styles from '../login/login.module.css'
import { Button } from 'react-bootstrap';

function Login() {
    const httpservice = new HttpUsersService()
    const navigate = useNavigate()
    const [username, setUserName] = useState();
    const [password, setPassword] = useState();


    useEffect(() => {
        sessionStorage.clear();
    }, []);

    const Login1 = (e) => {
        e.preventDefault();
        const data = { username: username, password: password };
        httpservice.login(data)
            .then((result) => {
                console.log(result.data.userDetails);
                const serializedState = JSON.stringify(result.data.userDetails);
                sessionStorage.setItem('myData', serializedState);
                const user = result.data.userDetails;
                console.log(result.data.message, user);
                if (result.data.status === 200) {
                    if (user.role === "mp" | user.role === "smp") {
                        navigate("/homePageMP/" + user.palgaId)
                    }
                    else {
                        navigate("/homePageTeam/" + user.palgaId + '/' + user.teamId)
                    }
                }
                else
                    alert('Invalid User');
            })
    };


    return <div className="login-wrapper">
        <h1>התחברות</h1>
        <form className={styles.loginDiv} onSubmit={Login1}>
            <label>
                <p>שם משתמש</p>
                <input type="text" onChange={e => setUserName(e.target.value)} />
            </label>
            <br></br>
            <label>
                <p>סיסמא</p>
                <input type="password" onChange={e => setPassword(e.target.value)} />
            </label>
            <div>
                <Button type="submit">כניסה</Button>
            </div>
        </form>
    </div>
}
export default Login;