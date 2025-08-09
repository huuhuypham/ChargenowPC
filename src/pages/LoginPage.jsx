import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StationsPage from './StationsPage';

// --- Các thành phần Icon SVG không thay đổi ---
const MenuIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);
const UserIcon = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
    <circle cx="12" cy="7" r="4"></circle>
  </svg>
);
const LockIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>
);
const EyeIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
        <circle cx="12" cy="12" r="3"></circle>
    </svg>
);
const EyeOffIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"></path>
        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"></path>
        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"></path>
        <line x1="2" x2="22" y1="2" y2="22"></line>
    </svg>
);
const FacebookIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#1877F2" strokeWidth="0">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
    </svg>
);
const AppleIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M15.36.72a4.42,4.42,0,0,0-3.1,1.24,4.33,4.33,0,0,0-1.33,3.23,3.78,3.78,0,0,0,1,2.61,3.48,3.48,0,0,0,2.39,1,3.36,3.36,0,0,0-2.29,1,3.78,3.78,0,0,0-1,2.71A4.2,4.2,0,0,0,12.5,15.2a4.11,4.11,0,0,0,2.86,1.2,4.2,4.2,0,0,0,3.1-1.45,1.3,1.3,0,0,1,.61-.75,1.18,1.18,0,0,1,.79-.2,1.23,1.23,0,0,1,.84.38,1.2,1.2,0,0,1,.38.84,4.37,4.37,0,0,1-1.5,3.3,4.67,4.67,0,0,1-3.41,1.54,4.4,4.4,0,0,1-3.23-1.33A4.33,4.33,0,0,1,8.6,15.54a3.36,3.36,0,0,1,2.29-1,3.78,3.78,0,0,1,1-2.71,4.2,4.2,0,0,1-1.45-3.1,4.11,4.11,0,0,1,1.2-2.86A4.2,4.2,0,0,1,15.14,4.7a4.4,4.4,0,0,1,3.23,1.33,1.25,1.25,0,0,0,.81.43,1.18,1.18,0,0,0,.78-.2,1.23,1.23,0,0,0,.38-.84,1.2,1.2,0,0,0-.38-.84A4.37,4.37,0,0,0,18.46.72,4.67,4.67,0,0,0,15.36.72Z"></path>
        <path d="M12.42,4.62a3.83,3.83,0,0,0-1.48-2.87A3.56,3.56,0,0,0,8.23.47a6.44,6.44,0,0,0-2.29,4.5,6.18,6.18,0,0,0,2.69,5,3.8,3.8,0,0,0,2.87,1.2,1.18,1.18,0,0,1,1,.73,1.2,1.2,0,0,1-.63,1.43,1.18,1.18,0,0,1-1.43-.63,3.8,3.8,0,0,0-2.87-1.2,6.18,6.18,0,0,0-5,2.69,6.44,6.44,0,0,0,4.5,2.29,3.56,3.56,0,0,0,2.71-.47,3.83,3.83,0,0,0,1.48-2.87,1.2,1.2,0,0,1,.63-1.43,1.18,1.18,0,0,1,1.43.63,1.2,1.2,0,0,1-.73,1,3.8,3.8,0,0,0,1.2,2.87,6.18,6.18,0,0,0,5-2.69,6.44,6.44,0,0,0-4.5-2.29A3.56,3.56,0,0,0,12.42,4.62Z"></path>
    </svg>
);
const GoogleIcon = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
    </svg>
);

// --- Component Trang Admin (để mô phỏng chuyển trang) ---
const AdminPage = ({ onLogout }) => {
    return (
        <div className="bg-[#1F1D2B] text-white font-sans min-h-screen flex items-center justify-center p-4">
            <div className="bg-[#252836] p-8 md:p-12 rounded-2xl shadow-lg text-center">
                <h1 className="text-3xl md:text-4xl font-bold mb-6">Chào mừng, Admin!</h1>
                <p className="text-gray-400 mb-8">Bạn đã đăng nhập thành công vào trang quản trị.</p>
                <button
                    onClick={onLogout}
                    className="w-full bg-red-500 text-white font-bold py-3 rounded-lg hover:bg-red-600 transition-all duration-300"
                >
                    Đăng xuất
                </button>
            </div>
        </div>
    );
};


// --- Component Trang Đăng Nhập ---
const LoginPage = ({ onLoginSuccess }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const handleLogin = (event) => {
        event.preventDefault(); // Ngăn form tải lại trang
        setError(''); // Xóa lỗi cũ

        // Logic kiểm tra đăng nhập
        if (username === 'admin' && password === 'admin') { // Mật khẩu mẫu là 'admin'
            console.log('Đăng nhập thành công!');
            // onLoginSuccess(); // Gọi hàm callback khi thành công
            navigate('/stations');
        } else {
            console.log('Sai tên đăng nhập hoặc mật khẩu');
            setError('Sai tên đăng nhập hoặc mật khẩu.');
        }
    };

    return (
        <div className="bg-[#1F1D2B] text-white font-sans min-h-screen flex items-center justify-center p-4">
            <div className="bg-[#252836] p-8 md:p-12 rounded-2xl shadow-lg w-full max-w-sm md:max-w-md">
                <header className="flex justify-between items-center mb-8">
                    <button className="text-gray-400 hover:text-white"><MenuIcon /></button>
                    <button className="text-gray-400 hover:text-white"><UserIcon /></button>
                </header>
                <h1 className="text-3xl md:text-4xl font-bold mb-10">
                    Welcome to <br /> ChargeNow
                </h1>
                <form onSubmit={handleLogin}>
                    {/* Hiển thị thông báo lỗi nếu có */}
                    {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
                    
                    <div className="relative mb-4">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3"><UserIcon className="h-5 w-5 text-gray-400" /></span>
                        <input
                            type="text"
                            placeholder="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-[#1F1D2B] border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#12F7D6]"
                        />
                    </div>
                    <div className="relative mb-4">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3"><LockIcon className="h-5 w-5 text-gray-400" /></span>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full pl-10 pr-10 py-3 bg-[#1F1D2B] border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#12F7D6]"
                        />
                        <button type="button" onClick={togglePasswordVisibility} className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-white">
                            {showPassword ? <EyeOffIcon className="h-5 w-5"/> : <EyeIcon className="h-5 w-5"/>}
                        </button>
                    </div>
                    <div className="flex justify-between items-center mb-6 text-sm">
                        <label className="flex items-center text-gray-400">
                            <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="form-checkbox h-4 w-4 bg-gray-700 border-gray-600 text-[#12F7D6] rounded focus:ring-[#12F7D6]" />
                            <span className="ml-2">Remember me</span>
                        </label>
                        <a href="#" className="text-[#12F7D6] hover:underline">Forgot Password?</a>
                    </div>
                    <button type="submit" className="w-full bg-[#12F7D6] text-black font-bold py-3 rounded-lg hover:bg-opacity-90 transition-all duration-300 shadow-[0_4px_20px_rgba(18,247,214,0.3)]">
                        Login
                    </button>
                </form>
                <div className="text-center text-sm text-gray-400 mt-6">
                    <p>Don't have an account? <a href="#" className="text-[#12F7D6] font-bold hover:underline">Sign up</a></p>
                </div>
                <div className="flex items-center my-6">
                    <hr className="flex-grow border-t border-gray-700" />
                    <span className="mx-4 text-gray-500 text-sm">Or Continue With</span>
                    <hr className="flex-grow border-t border-gray-700" />
                </div>
                <div className="flex justify-center space-x-4">
                    <button className="bg-gray-700 p-3 rounded-full hover:bg-gray-600 transition-colors"><FacebookIcon className="h-6 w-6" /></button>
                    <button className="bg-gray-700 p-3 rounded-full hover:bg-gray-600 transition-colors"><AppleIcon className="h-6 w-6 text-white" /></button>
                    <button className="bg-gray-700 p-3 rounded-full hover:bg-gray-600 transition-colors"><GoogleIcon className="h-6 w-6" /></button>
                </div>
            </div>
        </div>
    );
};


// --- Component App chính để quản lý trạng thái ---
function App() {
    const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

    const handleLoginSuccess = () => {
        setIsAdminLoggedIn(true);
    };

    const handleLogout = () => {
        setIsAdminLoggedIn(false);
    };

    // Dựa vào trạng thái đăng nhập để hiển thị trang tương ứng
    if (isAdminLoggedIn) {
        return <StationsPage onLogout={handleLogout} />;
    } else {
        return <LoginPage onLoginSuccess={handleLoginSuccess} />;
    }
}

export default App;
