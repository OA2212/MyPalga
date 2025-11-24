import { Outlet, Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import Login from './components/login/login';
import HomePageMP from './components/homePageMP/homePageMP';
import HomePageTeam from './components/homePageTeam/homePageTeam';
import Practices from './components/practices/practices';
import Tzelem from './components/tzelem/tzelem';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import Tash from './components/tash/tash';
import MedicalReferral from './components/medicalReferral/medicalReferral';
import Shooting from './components/shooting/shooting';
import ItemsLists from './components/itemsLists/itemsLists';
import Schedules from './components/schedules/schedules';
import CreateNewSchedule from './components/schedules/createNewSchedule';
import NoAccess from './components/noAccess/noAccess';

function App() {
  const location = useLocation();
  const params = extractParams(location.pathname);
  const paramsForMp = extractParamsForMp(location.pathname);

  function extractParams(pathname) {
    const regex = /\/(\w+)\/(\w+)\/(\w+)/g;
    const matches = regex.exec(pathname);
    
    if (!matches) {
      return {} 
    }
    const [,,palgaId, teamId] = matches;
    
    return {
      palgaId,
      teamId,
    };
  }

  function extractParamsForMp(pathname) {
    const regex = /\/(\w+)\/(\w+)/g;
    const matches = regex.exec(pathname);
    
    if (!matches) {
      return {} 
    }
    const [,,palgaId] = matches;
    
    return {
      palgaId,
    };
  }
  
  const hasAccessPalgaAndTeam = () => {
    const myData = JSON.parse(sessionStorage.getItem("myData"));

    if (!myData) {
      return false;
    }

    if ((myData.palgaId === Number(params.palgaId) && myData.teamId === Number(params.teamId))||(myData.palgaId === Number(params.palgaId) && (myData.role==='mp'||myData.role==='smp'))) {
      return true;
    }
    else{
      return false;
    }
  };
  const hasAccessPalga = () => {
    const myData = JSON.parse(sessionStorage.getItem("myData"));

    if (!myData) {
      return false;
    }

    if (myData.palgaId === Number(paramsForMp.palgaId)) {
      return true;
    }
    else{
      return false;
    }
  };
  
  const hasAccessPalgaAndRole = () => {
    const myData = JSON.parse(sessionStorage.getItem("myData"));

    if (!myData) {
      return false;
    }

    if (myData.palgaId === Number(paramsForMp.palgaId)&&(myData.role==='mp'||myData.role==='smp')) {
      return true;
    }
    else{
      return false;
    }
  };

  return (
    <div className="App">
      <Routes>
        <Route index element={<Login></Login>}></Route>
        <Route path="/homePageMp/:palgaId" element={hasAccessPalgaAndRole()? <HomePageMP></HomePageMP> : <NoAccess></NoAccess>}></Route>
        <Route path="/homePageTeam/:palgaId/:teamId" element={hasAccessPalgaAndTeam()?<HomePageTeam></HomePageTeam>: <NoAccess></NoAccess>}></Route>
        <Route path='/practices/:palgaId/:teamId' element={hasAccessPalgaAndTeam() ?<Practices></Practices>:<NoAccess></NoAccess>}></Route>
        <Route path='/tzelem/:palgaId/:teamId' element={hasAccessPalgaAndTeam() ?<Tzelem></Tzelem>: <NoAccess></NoAccess>}></Route>
        <Route path='/tash/:palgaId/:teamId' element={hasAccessPalgaAndTeam() ?<Tash></Tash>: <NoAccess></NoAccess>}></Route>
        <Route path='/medicalReferral/:palgaId/:teamId' element={hasAccessPalgaAndTeam() ?<MedicalReferral></MedicalReferral>:<NoAccess></NoAccess>}></Route>
        <Route path='/shooting/:palgaId/:teamId' element={hasAccessPalgaAndTeam() ?<Shooting></Shooting>: <NoAccess></NoAccess>}></Route>
        <Route path='/ItemsLists/:palgaId/:teamId' element={hasAccessPalgaAndTeam() ?<ItemsLists></ItemsLists>: <NoAccess></NoAccess>}></Route>
        <Route path='/schedules/:palgaId' element={hasAccessPalga()?<Schedules></Schedules>: <NoAccess></NoAccess>}></Route>
        <Route path='/createNewSchedule/:palgaId' element={hasAccessPalga()?<CreateNewSchedule></CreateNewSchedule>: <NoAccess></NoAccess>}></Route>
      </Routes>
      <Outlet></Outlet>
    </div>
  );
}

export default App;
