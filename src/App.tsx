import { Route, Routes } from 'react-router-dom';
import LoginPage from './pages/auth/login';
import RegisterPage from './pages/auth/register';
import AuthLayout from './layouts/auth/layout';
import HomePage from './pages/home';
export default function App() {
	return (
		<Routes>
			<Route
				path='/'
				index
				element={<HomePage />}
			/>
			<Route element={<AuthLayout />}>
				<Route
					path='login'
					element={<LoginPage />}
				/>
				<Route
					path='register'
					element={<RegisterPage />}
				/>
			</Route>
		</Routes>
	);
}

