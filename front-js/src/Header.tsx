import { Link, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import '../public/css/header.css';

export default function Header() {
	const { i18n } = useTranslation();
	const { t } = useTranslation();
	const location = useLocation();

	const blacklist = ['/demo'];

	const changeLanguage = () => {
		const newLang = i18n.language === 'fr' ? 'en' : 'fr';
		i18n.changeLanguage(newLang);
	};

	const currentLanguage = i18n.language;
	const flagEmoji = currentLanguage === 'fr' ? '🇫🇷' : '🇬🇧';

	const baliseFlag = (
		<div className="ml-auto">
			<div className="header-buttons">
			<button onClick={changeLanguage} className="button">
				{flagEmoji}
			</button>
			</div>
		</div>
	);

	const putNotFlag = blacklist.includes(location.pathname);

	return (
    <header className="bg-white">
        <nav className="flex items-center justify-between">
            <div className="header-buttons">
                <Link to="/demo">		
                    <button className="button">
                        {t('header.demo')}
                    </button>
                </Link>
				<Link to="/upload">		
                    <button className="button">
                        {t('header.upload')}
                    </button>
                </Link>
            </div>
            <Link to="/" className="logo-container">
                <img src="/images/spltchr.gif" alt="SPLTCHR logo GIF" />
            </Link>
            <div className="header-buttons">
                <Link to="/login">		
                    <button className="button">
                        {t('header.connexion')}
                    </button>
                </Link>
				<Link to="/register">		
                    <button className="button">
                        {t('header.register')}
                    </button>
                </Link>
                {putNotFlag ? '' : baliseFlag}
            </div>
        </nav>
    </header>
);

}
