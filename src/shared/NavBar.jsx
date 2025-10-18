import { NavLink } from "react-router-dom";
import { AuthContext } from "../provider/AuthContext";
import { use } from "react";

const NavBar = () => {

    const { user } = use(AuthContext)



    const links = <>
        <li><NavLink to="/" className="font-roboto text-[18px] font-semibold" onClick={() => (document.getElementById("my-drawer").checked = false)}>Home</NavLink></li>
        {user && <>
            <li><NavLink to="/dashboard" className="font-roboto text-[18px] font-semibold">Dashboard</NavLink></li>
        </>
        }
        <li><NavLink to="/about" className="font-roboto text-[18px] font-semibold">About</NavLink></li>
        <li><NavLink to="/contact" className="font-roboto text-[18px] font-semibold">Contact</NavLink></li>
    </>
    return (
        <div>  
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {links}
                        </ul>
                    </div>
                    <img src="/RideEase.png" className="h-auto w-[200px] rounded-[16px]" alt="" />
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {links}
                    </ul>
                </div>
                {user ? <div className="navbar-end"> <NavLink to="/dashboard"><button className="btn rounded-full border-2 w-[60px] h-[60px]"><img src={user.photoURL} className="w-full h-full object-cover rounded-full" alt="" /></button></NavLink></div> : <div className="navbar-end">
                    <NavLink to="/login"><button className="btn bg-[#19a69f] text-white font-bold w-[100px] h-[40px] text-[16px]">
                        Login
                    </button></NavLink>
                </div>}
            </div>
        </div>

    );
};

export default NavBar;
