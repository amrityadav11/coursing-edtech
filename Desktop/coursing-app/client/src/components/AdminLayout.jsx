import AdminSidebar from './AdminSidebar';
import '../styles/AdminLayout.css';

function AdminLayout({ children }) {
    return (
        <div className="admin-layout">
            <AdminSidebar />
            <div className="admin-main">
                {children}
            </div>
        </div>
    );
}

export default AdminLayout;
