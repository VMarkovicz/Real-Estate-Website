import { NavLink } from 'react-router-dom';
import { CircleUser, MapPin} from 'lucide-react';
import classes from './NavBar.module.scss';
import { Button as MotionButton } from '../MotionButton/MotionButton';
// import logo from '../../assets/logo.png'

export const NavBar = () => {
  return (
    <nav className={classes.container}>
      <div className={classes.nav}>
        <MotionButton isLink>
          <NavLink to={'/home'} className={classes.nav__LogoLink}>
            {/* <img src={logo} alt='logo' className={classes.logo} /> */}
            MRKVZ
          </NavLink>
        </MotionButton>
      </div>

      <div className={classes.nav}>
        <MotionButton isLink>
          <NavLink to={'/home'} className={classes.nav__TextLink}>
            Home
          </NavLink>
        </MotionButton>

        <MotionButton isLink>
          <NavLink to={'/listings'} className={classes.nav__TextLink}>
            Listings
          </NavLink>
        </MotionButton>

        <MotionButton isLink>
          <NavLink to={'/sell'} className={classes.nav__TextLink}>
            Sell
          </NavLink>
        </MotionButton>

        <MotionButton isLink>
          <NavLink to={'/agents'} className={classes.nav__TextLink}>
            Agents
          </NavLink>
        </MotionButton>
      </div>

      <div className={classes.nav}>
        <MotionButton isLink>
          <NavLink to={'/maps'} className={classes.nav__IconLink}>
            <MapPin />
          </NavLink>
        </MotionButton>

        <MotionButton isLink>
          <NavLink to={'/login'} className={classes.nav__IconLink}>
            <CircleUser />
          </NavLink>
        </MotionButton>
      </div>
    </nav>
  )
}
