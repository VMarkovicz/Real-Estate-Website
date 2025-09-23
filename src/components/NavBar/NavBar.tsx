import { NavLink, Route, Routes } from 'react-router-dom';
import classes from './NavBar.module.scss';
import App from '../../App';

const navLinkStyle = ({ isActive }: { isActive: boolean }) => ({
  color: isActive ? '#007bff' : '#333',
  textDecoration: isActive ? 'none' : 'underline',
  fontWeight: isActive ? 'bold' : 'normal',
  padding: '5px 10px'
})

export const NavBar = () => {
  return (
    <div className={classes.container}>
      <img>
        <NavLink to={'/'} style={navLinkStyle}>Home</NavLink>
      </img>
      <nav>
        <NavLink to={'/'} style={navLinkStyle}>Home</NavLink>
        {/* <NavLink to={'/listings'} style={navLinkStyle}>Listings</NavLink> */}
      </nav>

      <Routes>
        <Route path="/" element={<App />} />
        {/* Add more routes here as needed */}
      </Routes>
    </div>
  )
}
