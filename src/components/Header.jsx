import { NavLink } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from '../firebase/config.js';
import { useDispatch } from 'react-redux';
import { setUser } from '../store/userSlice.js';


function Header({pageTitle}) {

  const dispatch = useDispatch();

  function handleSingOut() {
    if(confirm('Are u sure?')) {
      signOut(auth).then(() => {
        dispatch(setUser(null));
      }).catch((error) => {
        // An error happened.
      });
    }
    
  }

    return (
      <>

            <h1>{pageTitle}</h1>

            <div className="header-btns">

                    <NavLink to="/">
                      <button className="btn">
                          Books List
                      </button>
                    </NavLink>

                    <NavLink to="/add-book">
                      <button className="btn">
                          Add Book +
                      </button>
                    </NavLink>

                    <button onClick={handleSingOut} className="btn transparent">
                      Logout
                    </button>

               
            </div>
    
      </>
    )
  }
  
  export default Header
  