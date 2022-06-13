import { Navigate } from 'react-router-dom';
import { logout } from '../api';

function Logout(props) {
  if (props.currentUser) {
    logout();
    return null;
  } else {
    return <Navigate to="/login" replace />
  }
}

export default Logout;
