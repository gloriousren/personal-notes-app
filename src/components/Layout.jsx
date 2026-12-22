import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';

function Layout() {
    const { user, signOut } = useAuth(); 
    const { theme, toggleTheme } = useTheme(); 
    const { language, toggleLanguage, t } = useLanguage(); 
    const navigate = useNavigate();

    const displayName = user?.name || user?.fullName || t('Pengguna', 'User');
    const displayEmail = user?.email || '';
    const initials = displayName.trim().charAt(0).toUpperCase() || 'U';
    
    function logout() { 
        signOut(); 
        navigate('/login', { replace: true }); 
    }
    
    return (
    <div className="app-layout">
        <aside className="sidebar"><div className="sidebar-top">
            <NavLink to="/" className="brand"><div className="brand-icon">✎</div><div><div className="brand-name">Second Brain</div><div className="brand-subtitle">Simple storage for quick notes and reminders.</div></div></NavLink>
            <nav className="sidebar-nav">
                <NavLink to="/" end className={({isActive}) => isActive ? 'sidebar-link active' : 'sidebar-link'}>
                <span className="sidebar-icon">
                    ⌂
                </span>
                <span>{t('Semua Catatan','All Notes')}
                </span>
                </NavLink>
                
                <NavLink to="/archives" className={({isActive}) => isActive ? 'sidebar-link active' : 'sidebar-link'}>
                <span className="sidebar-icon">
                    ⎙
                </span>
                <span>{t('Arsip','Archive')}
                </span>
                </NavLink>

                <NavLink to="/notes/new" className={({isActive}) => isActive ? 'sidebar-link active' : 'sidebar-link'}>
                <span className="sidebar-icon">
                    ＋
                </span>
                <span>{t('Tambah Catatan','Add Note')}
                    </span>
                </NavLink>
                </nav>
                </div>

                {/* bottom */}
                <div className="sidebar-bottom" data-purpose="sidebar-bottom-controls">
                    <div className="sidebar-profile-card">
                        <div className="sidebar-profile-main">
                        <div className="sidebar-avatar-wrap">
                            <div className="sidebar-avatar">{initials}</div>
                        </div>
                        <div className="sidebar-profile-copy">
                            <p className="sidebar-profile-name">{displayName}</p>
                            <p className="sidebar-profile-email">{displayEmail}</p>
                        </div>
                        </div>
                        <span className="sidebar-profile-menu" title={t('Profil akun', 'Account profile')} aria-hidden="true">⋮</span>
                    </div>

                    <div className="sidebar-preferences">
                        <button className="sidebar-preference-button" data-purpose="theme-toggle" type="button" onClick={toggleTheme}>
                            <span className="sidebar-preference-icon">{theme === 'light' ? '☾' : '☀'}</span>
                            {/* <span>{theme === 'light' ? t('Mode Gelap', 'Dark Mode') : t('Mode Terang', 'Light Mode')}</span> */}
                        </button>
                        
                        <button className="sidebar-preference-button" data-purpose="language-selector" type="button" onClick={toggleLanguage}>
                            <span>{language === 'id' ? 'ID' : 'EN'}</span>
                        </button>
                    </div>

                    <button className="sidebar-logout-button" data-purpose="logout-action" type="button" onClick={logout}>
                        <span>{t('Keluar', 'Log out')}</span>
                    </button>
                </div>
            </aside>
            <div className="app-main"><main className="main-content"><Outlet /></main></div>
        </div>
        );
}

export default Layout;


// import { NavLink, Outlet } from 'react-router-dom';

// function Layout() {
//     return (
//         <div className="app-layout">
//             <aside className='sidebar'>
//                 <div className='sidebar-top'>
//                     <NavLink to="/" className="brand">
//                     <div className="brand-icon">✎</div>

//                     <div>
//                         <div className="brand-name">Second Brain</div>
//                         <div className='brand-subtitle'>
//                             Simple storage for quick notes and reminders.
//                         </div>
//                     </div>
//                     </NavLink>

//                     <nav className="sidebar-nav">
//                         <NavLink to="/" end className={({ isActive }) => isActive 
//                         ? 'sidebar-link active'
//                         : 'sidebar-link'
//                     }
//                     >
//                         <span className='sidebar-icon'>⌂</span>
//                         <span>All Notes</span>
//                         </NavLink>

//                     <NavLink
//                         to="/archives"
//                         className={({ isActive }) =>
//                         isActive
//                             ? 'sidebar-link active'
//                             : 'sidebar-link'
//                         }
//                     >
//                         <span className="sidebar-icon">⎙</span>
//                         <span>Archive</span>
//                     </NavLink>

//                         <NavLink
//                         to="/notes/new" className={({ isActive }) => isActive
//                         ? 'sidebar-link active'
//                         : 'sidebar-link'
//                     }
//                     >
//                         <span className="sidebar-icon">＋</span>
//                         <span>Add Note</span>
//                         </NavLink>   
//                     </nav>
//                 </div>
//             </aside>

//             <div className="app-main">
                
//                 <main className="main-content">
//                     <Outlet />
//                 </main>
//             </div>
//         </div>
//     );
// }

// export default Layout;