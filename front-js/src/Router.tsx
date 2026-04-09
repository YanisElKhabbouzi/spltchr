import { Route, Routes } from 'react-router';
import Upload from './Upload';
import Login from './UserManager/Login';
import Error from './Error';
import Demo from './Demo';
import UserCreator from './UserManager/UserCreator';
import VideoPlayer from './VideoPlayer';

export default function Router() {
	return (
		<Routes>
			<Route path="/upload" element={<Upload />} />
			<Route path="/login" element={<Login />} />
			<Route path="/register" element={<UserCreator />} />
			<Route path="/video" element={<VideoPlayer />} />
			<Route path="/error_page" element={<Error />} />
			<Route path="/demo" element={<Demo />} />
		</Routes>
	);
}
