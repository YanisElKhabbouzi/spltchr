import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import Router from './Router';
import Header from './Header';
import Footer from './Footer'

const root = createRoot(document.querySelector('main')!);
root.render(
	<BrowserRouter>
		<Header />
		<Router />
		<Footer />
	</BrowserRouter>
);
