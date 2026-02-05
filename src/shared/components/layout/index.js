import PropTypes from 'prop-types';
import style from './style.module.scss';
import Navbar from '../Navbar';
import { navItems } from '@/shared/constants/HeaderContent';
async function AppLayout({ children }) {
    // Set light mode based on local storage value
    typeof window !== 'undefined' && window.document.documentElement.setAttribute('data-light-mode', window.localStorage.getItem('light-theme') === 'dark' ? 'false' : 'true');

    // Normal rendering of the layout
    return (
        <div className={`${style.main_Container}`}>
            <Navbar navItems={navItems} />
            <main className="w-[calc(100vw-250px)] !p-4 overflow-y-scroll h-[calc(100vh-2px)]">
                {children}
            </main>
        </div>
    );
}
AppLayout.PropTypes = {
    children: PropTypes.node.isRequired,
};

export default AppLayout;