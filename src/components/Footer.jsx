import { IoHome } from "react-icons/io5";
import { BiSolidWidget } from "react-icons/bi";
import { BsCalendarCheckFill } from "react-icons/bs";
import { HiUser } from "react-icons/hi2";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer>
            <div className="flex items-center justify-between border rounded-full p-4 sticky scroll-none bg-black text-white">
                <Link to={'/home'}>
                    <IoHome size={20} />
                </Link>
                <Link to={'/service'}>
                    <BiSolidWidget size={20} />
                </Link>
                <Link to={'/booking'}>
                    <BsCalendarCheckFill size={20} />
                </Link>
                <Link to={'/profile'}>
                    <HiUser size={20} />
                </Link>
            </div>
        </footer>
    )
}

export default Footer