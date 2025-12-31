import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
	return (
		<div className='min-h-screen max-w-screen mx-auto bg-gray-800 flex justify-center'>
			<Outlet />
		</div>
	);
}
