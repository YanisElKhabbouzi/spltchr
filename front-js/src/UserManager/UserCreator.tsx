import { useTranslation } from 'react-i18next';

export default function UserCreator() {
	const { t } = useTranslation();
	return (
		<div style={{ backgroundColor: 'white', color: 'black', padding: '5%' }}>
			{/* TODO ip */}
			<form
				action="http://152.228.135.200:8081/user"
				method="POST"
				style={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
				}}
			>
				<p>{t('userCreator.mail')}</p>
				<input type="text" name="mail" required />

				<p>{t('userCreator.password')}</p>
				<input type="password" name="password" required />

				<input
					type="Submit"
					value={t('userCreator.inscrire')}
					style={{ margin: '2%', marginTop: '8%' }}
				/>
			</form>
		</div>
	);
}
