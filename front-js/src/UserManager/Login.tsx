import '../../public/css/login.css';
import { useTranslation } from 'react-i18next';

export default function Login() {

	const { t } = useTranslation();
	return (
		<div className="login-container">
			<h1>{t('login.connexion')}</h1>

			<form
				method="post"
				action="http://spltchr.dev/api/login"
				className="form-example"
			>
				<label htmlFor="login">{t('login.mail')} :</label>
				<input type="text" id="mail" name="mail" required />

				<label htmlFor="password">{t('login.password')} :</label>
				<input type="password" id="password" name="password" required />

				<input type="submit" value={t('login.connexion')} className="submit-button" />
			</form>
		</div>
	);
}
