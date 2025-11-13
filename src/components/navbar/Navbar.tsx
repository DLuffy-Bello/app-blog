import React from 'react'
import Header from '@assets/logos/header.svg'
import User from '@assets/icons/user.svg'
import { INavOperationsProps } from '.'
import './Navbar.scss'
import { Link } from 'react-router-dom'

export const Navbar: React.FC = () => {
    return (
        <div className="navbar-container">
            <img src={Header} className="md:w-20 md:h-[4.625rem] my-[.625rem] w-10 h-10" />
            <img src={User} className="md:w-20 md:h-[4.625rem] my-[.625rem] w-10 h-10" />
        </div>
    )
}

export const NavOperations: React.FC<INavOperationsProps> = ({ items }) => {
    return (
        <div className="nav-operations-container">
            {items.map((item, index) => (
                <Link to={item.path} key={index} className="mx-2">
                    <img src={item.icon} className="md:w-20 md:h-20 w-10 h-10" />
                </Link>
            ))}
        </div>
    )
}
