import InstructorSidebar from './InstructorSidebar';
import '../styles/InstructorLayout.css';

function InstructorLayout({ children }) {
    return (
        <div className="instructor-layout">
            <InstructorSidebar />
            <div className="instructor-main">
                {children}
            </div>
        </div>
    );
}

export default InstructorLayout;
