import dayjs from 'dayjs';
import {navIcons, navLinks} from "#constants/index.js";
import { useWindows } from "#store/window.js";

const Navbar = () => {
    const { openWindow, closeWindow, windows } = useWindows();

    const toggle = (type) => {
        const window = windows[type]
        if (window && window.isOpen) {
            closeWindow(type)
        } else if (window) {
            openWindow(type)
        }
    }

    return (
        <nav>
            <div>
                <img src='/images/logo.svg' alt='logo' />
                <p className="font-bold">Saathvik's Portfolio</p>
                <ul>
                    {navLinks.map(({id, name, type}) => (
                        <li key={id}>
                            <p onClick={() => toggle(type)}>{name}</p>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <ul>
                {navIcons.map(({id, img}) => (
                  <li key={id}>
                        <img src={img} className="icon-hover" alt={`icon-${id}`} />
                  </li>

                ))}
                </ul>
                <time>{dayjs().format('ddd MMM D h:mm A')}</time>
            </div>


        </nav>
    )
}
export default Navbar
