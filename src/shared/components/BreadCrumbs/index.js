import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import './BreadCrumbs.css';

const BreadCrumbs = ({ items }) => {
    if (!items || items.length === 0) return null;

    return (
        <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol>
                {items.map((item, idx) => (
                    <li key={item.label}>
                        {item.to && idx !== items.length - 1 ? (
                            <Link to={item.to}>{item.label}</Link>
                        ) : (
                            <span>{item.label}</span>
                        )}
                        {idx < items.length - 1 && <span className="separator">/</span>}
                    </li>
                ))}
            </ol>
        </nav>
    );
};

BreadCrumbs.propTypes = {
    items: PropTypes.arrayOf(
        PropTypes.shape({
            label: PropTypes.string.isRequired,
            to: PropTypes.string,
        })
    ).isRequired,
};

export default BreadCrumbs;