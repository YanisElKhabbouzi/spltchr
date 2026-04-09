import { useRef, useState, type ChangeEvent } from 'react';
import ReactModal from 'react-modal';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import './Config/i18n';

export default function Upload() {
	const { t } = useTranslation();
	const [isOpen, setIsOpen] = useState(false);
	const [listNomFichiers, setListNomFichiers] = useState<string[]>([
		'',
		'',
		'',
		'',
		'',
	]);
	const [watermarkVisibility, setWatermarkVisibility] = useState<boolean[]>([
		true,
		true,
		true,
		true,
		true,
	]);
	const navigate = useNavigate();

	ReactModal.setAppElement('main');

	const refVideo1 = useRef<HTMLInputElement>(null);
	const refVideo2 = useRef<HTMLInputElement>(null);
	const refVideo3 = useRef<HTMLInputElement>(null);
	const refVideo4 = useRef<HTMLInputElement>(null);
	const refAudio1 = useRef<HTMLInputElement>(null);

	function handleLabelInput(
		e: ChangeEvent<HTMLInputElement>,
		inputRef: React.RefObject<HTMLInputElement>,
		index: number
	) {
		e.preventDefault();
		e.stopPropagation();
		const currentName = [...listNomFichiers];

		if (inputRef.current?.files && inputRef.current.files.length > 0) {
			const file = inputRef.current.files[0];
			currentName[index] = file.name;

			const currentMark = [...watermarkVisibility];

			if (index < 4) {
				if (!file.type.startsWith('video/')) {
					alert(t('alert.video'));
					return;
				}
				if (file.size > 70 * 1024 * 1024) {
					alert(t('alert.videoSize'));
					return;
				}
			} else {
				if (!file.type.startsWith('audio/')) {
					alert(t('alert.audio'));
					return;
				}
				if (file.size > 20 * 1024 * 1024) {
					alert(t('alert.audioSize'));
					return;
				}
			}

			currentMark[index] = false;
			setWatermarkVisibility(currentMark);
		}

		setListNomFichiers(currentName);
	}

	const handleDrop = (
		e: React.DragEvent<HTMLDivElement>,
		inputRef: React.RefObject<HTMLInputElement>,
		index: number
	) => {
		e.preventDefault();
		e.stopPropagation();
		if (!inputRef.current) return;

		const files = e.dataTransfer.files;
		if (files.length === 0) return;

		const file = files[0];
		const currentMark = [...watermarkVisibility];

		if (index < 4) {
			// vidéos
			if (!file.type.startsWith('video/')) {
				alert(t('alert.video'));
				return;
			}
			if (file.size > 70 * 1024 * 1024) {
				alert(t('alert.videoSize'));
				return;
			}
		} else {
			// audio
			if (!file.type.startsWith('audio/')) {
				alert(t('alert.audio'));
				return;
			}
			if (file.size > 20 * 1024 * 1024) {
				alert(t('alert.audioSize'));
				return;
			}
		}

		currentMark[index] = false;
		setWatermarkVisibility(currentMark);

		if (inputRef.current) {
			const dt = new DataTransfer();
			dt.items.add(file);
			inputRef.current.files = dt.files;

			const newNames = [...listNomFichiers];
			newNames[index] = file.name;
			setListNomFichiers(newNames);
		}

		e.currentTarget.classList.remove('drag-over');
	};

	const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
		e.preventDefault();
		e.currentTarget.classList.add('drag-over');
	};

	const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
		e.preventDefault();
		e.currentTarget.classList.remove('drag-over');
	};

	function sendVideo() {
		const formData = new FormData();

		const videoFiles = [
			refVideo1.current?.files?.[0],
			refVideo2.current?.files?.[0],
			refVideo3.current?.files?.[0],
			refVideo4.current?.files?.[0],
		];

		const audioFile = refAudio1.current?.files?.[0];

		const validVideoFiles = videoFiles.filter(file => file !== undefined);

		if (validVideoFiles.length === 4 && audioFile) {
			validVideoFiles.forEach(file => {
				formData.append('videos', file);
			});

			formData.append('audio', audioFile);

			console.log(formData);

			// TODO IP
			fetch('http://172.18.49.93:8080/received-video', {
				method: 'POST',
				body: formData,
			});

			navigate('/demo');
		} else {
			setIsOpen(false);
			const missingVideos = 4 - validVideoFiles.length;
			const missingAudio = audioFile ? 0 : 1;
			let alertMessage = 'Il manque :';

			if (missingVideos > 0) {
				alertMessage += ` ${missingVideos} fichier${missingVideos > 1 ? 's vidéo' : ' vidéo'}`;
			}

			if (missingAudio > 0) {
				alertMessage += `${missingVideos > 0 ? ' et ' : ''}1 fichier audio`;
			}

			alert(alertMessage);
		}
	}

	return (
		<div id="centered">
			<form
				method="POST"
				onSubmit={e => {
					e.preventDefault();
				}}
			>
				<h3>{t('upload.videosTitle')} </h3>
				<ul className="list_media">
					<li>
						<div
							className="file-input-wrapper"
							onDragOver={handleDragOver}
							onDragLeave={handleDragLeave}
							onDrop={e =>
								handleDrop(e, refVideo1 as React.RefObject<HTMLInputElement>, 0)
							}
						>
							<input
								type="file"
								id="video"
								ref={refVideo1}
								onChange={e =>
									handleLabelInput(
										e,
										refVideo1 as React.RefObject<HTMLInputElement>,
										0
									)
								}
								required
							/>
							<label htmlFor="video">
								{listNomFichiers[0]
									? listNomFichiers[0]
									: t('upload.insertVideo')}
							</label>
							<img
								id="wVideo1"
								className="watermark_media"
								src="/images/spltchr.gif"
								hidden={watermarkVisibility[0]}
							/>
						</div>
						<span>(70 Mo max.)</span>
					</li>
					<li>
						<div
							className="file-input-wrapper"
							onDragOver={handleDragOver}
							onDragLeave={handleDragLeave}
							onDrop={e =>
								handleDrop(e, refVideo2 as React.RefObject<HTMLInputElement>, 1)
							}
						>
							<input
								type="file"
								id="video2"
								ref={refVideo2}
								onChange={e =>
									handleLabelInput(
										e,
										refVideo2 as React.RefObject<HTMLInputElement>,
										1
									)
								}
								required
							/>
							<label htmlFor="video2">
								{listNomFichiers[1]
									? listNomFichiers[1]
									: t('upload.insertVideo')}
							</label>
							<img
								id="wVideo2"
								className="watermark_media"
								src="/images/spltchr.gif"
								hidden={watermarkVisibility[1]}
							/>
						</div>
						<span>(70 Mo max.)</span>
					</li>
					<li>
						<div
							className="file-input-wrapper"
							onDragOver={handleDragOver}
							onDragLeave={handleDragLeave}
							onDrop={e =>
								handleDrop(e, refVideo3 as React.RefObject<HTMLInputElement>, 2)
							}
						>
							<input
								type="file"
								id="video3"
								ref={refVideo3}
								onChange={e =>
									handleLabelInput(
										e,
										refVideo3 as React.RefObject<HTMLInputElement>,
										2
									)
								}
								required
							/>
							<label htmlFor="video3">
								{listNomFichiers[2]
									? listNomFichiers[2]
									: t('upload.insertVideo')}
							</label>
							<img
								id="wVideo3"
								className="watermark_media"
								src="/images/spltchr.gif"
								hidden={watermarkVisibility[2]}
							/>
						</div>
						<span>(70 Mo max.)</span>
					</li>
					<li>
						<div
							className="file-input-wrapper"
							onDragOver={handleDragOver}
							onDragLeave={handleDragLeave}
							onDrop={e =>
								handleDrop(e, refVideo4 as React.RefObject<HTMLInputElement>, 3)
							}
						>
							<input
								type="file"
								id="video4"
								ref={refVideo4}
								onChange={e =>
									handleLabelInput(
										e,
										refVideo4 as React.RefObject<HTMLInputElement>,
										3
									)
								}
								required
							/>
							<label htmlFor="video4">
								{listNomFichiers[3]
									? listNomFichiers[3]
									: t('upload.insertVideo')}
							</label>
							<img
								id="wVideo4"
								className="watermark_media"
								src="/images/spltchr.gif"
								hidden={watermarkVisibility[3]}
							/>
						</div>
						<span>(70 Mo max.)</span>
					</li>
				</ul>

				<h3>Audio </h3>
				<ul className="list_media">
					<li>
						<div
							className="file-input-wrapper"
							onDragOver={handleDragOver}
							onDragLeave={handleDragLeave}
							onDrop={e =>
								handleDrop(e, refAudio1 as React.RefObject<HTMLInputElement>, 4)
							}
						>
							<input
								type="file"
								id="audio"
								ref={refAudio1}
								onChange={e =>
									handleLabelInput(
										e,
										refAudio1 as React.RefObject<HTMLInputElement>,
										4
									)
								}
								hidden={watermarkVisibility[4]}
								required
							/>
							<label htmlFor="audio">
								{listNomFichiers[4]
									? listNomFichiers[4]
									: t('upload.insertAudio')}
							</label>
							<img
								id="wAudio1"
								className="watermark_media"
								src="/images/spltchr.gif"
								hidden={watermarkVisibility[4]}
							/>
						</div>
						<span>(20 Mo max.)</span>
					</li>
				</ul>

				<button type="submit" onClick={() => setIsOpen(true)}>
					{t('header.upload')}
				</button>
			</form>

			<ReactModal
				isOpen={isOpen}
				onRequestClose={() => setIsOpen(false)}
				contentLabel={t('upload.modalLabel')}
			>
				<h1>{t('upload.articles.title')}</h1>
				<p>{t('upload.articles.introduction')}</p>
				<p>{t('upload.iframe_usage')}</p>
				<section>
					<h2>{t('upload.articles.article_1.title')}</h2>
					<p>
						<strong>{t('upload.articles.article_1.section_1_1.title')}</strong>
						{t('upload.articles.article_1.section_1_1.content')}
					</p>
					<p>
						<strong>{t('upload.articles.article_1.section_1_2.title')}</strong>
						{t('upload.articles.article_1.section_1_2.content')}
					</p>
					<ul>
						<li>
							<strong>Reproduction:</strong>{' '}
							{t('upload.articles.article_1.section_1_2.list.reproduction')}
						</li>
						<li>
							<strong>Représentation:</strong>{' '}
							{t('upload.articles.article_1.section_1_2.list.representation')}
						</li>
						<li>
							<strong>Adaptation technique:</strong>{' '}
							{t('upload.articles.article_1.section_1_2.list.adaptation')}
						</li>
					</ul>
				</section>

				<section>
					<h2>{t('upload.articles.article_2.title')}</h2>
					<p>{t('upload.articles.article_2.content')}</p>
					<ul>
						<li>{t('upload.articles.article_2.list.pornographic')}</li>
						<li>{t('upload.articles.article_2.list.violence')}</li>
						<li>{t('upload.articles.article_2.list.hateful')}</li>
						<li>{t('upload.articles.article_2.list.intellectual_property')}</li>
					</ul>
				</section>

				<section>
					<h2>{t('upload.articles.article_3.title')}</h2>
					<p>{t('upload.articles.article_3.content')}</p>
				</section>

				<section>
					<h2>{t('upload.articles.article_4.title')}</h2>
					<p>
						<strong>{t('upload.articles.article_4.section_4_1.title')}</strong>
						{t('upload.articles.article_4.section_4_1.content')}
					</p>
					<p>
						<strong>{t('upload.articles.article_4.section_4_2.title')}</strong>
						{t('upload.articles.article_4.section_4_2.content')}
					</p>
					<p>
						<strong>{t('upload.articles.article_4.section_4_3.title')}</strong>
						{t('upload.articles.article_4.section_4_3.content')}
					</p>
				</section>

				<section>
					<h2>{t('upload.articles.article_5.title')}</h2>
					<p>{t('upload.articles.article_5.content')}</p>
				</section>

				<section>
					<h2>{t('upload.articles.article_6.title')}</h2>
					<p>{t('upload.articles.article_6.content')}</p>
				</section>

				<button className="button_green" onClick={() => sendVideo()}>
					{t('upload.accept')}
				</button>
				<button
					className="button_red"
					onClick={() => {
						setIsOpen(false);
						window.location.href = 'https://www.spltchr.tv/';
					}}
				>
					{t('upload.decline')}
				</button>
			</ReactModal>
		</div>
	);
}
