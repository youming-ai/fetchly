import type { Messages } from "./en";

export const pt: Messages = {
	language: {
		label: "Idioma",
	},
	nav: {
		features: "Como funciona",
		setup: "Primeira execução",
		download: "Baixar",
		menu: "Menu",
		skip: "Ir para o conteúdo",
		issues: "Problemas",
	},
	errors: {
		generic: "Algo deu errado. Tente novamente.",
	},
	errorBoundary: {
		title: "Algo deu errado",
		retry: "Tentar novamente",
		reload: "Recarregar a página",
		details: "Detalhes do erro",
	},
	seo: {
		homeTitle: "Fetchly – Baixador de vídeos grátis para Mac | Qualquer link de vídeo",
		homeDescription:
			"Fetchly é um app gratuito e de código aberto para Mac que salva o vídeo por trás de qualquer link sem DRM em MP4 ou MP3: links colados, páginas de vídeo e transmissões reproduzidas por uma página.",
	},
	home: {
		tagline: "Cole um link. Fique com o vídeo.",
		subtitle:
			"O Fetchly salva no seu Mac o vídeo por trás de um link, em MP4 ou MP3: cole um link de mais de 1.800 sites ou abra a página e reproduza o vídeo. As transmissões protegidas por DRM são a exceção.",
		download: "Baixar para Mac",
		requirements: "Grátis, para macOS 14 ou posterior com Apple Silicon.",
		unsignedNote: "Versão não assinada: o macOS solicitará uma confirmação na primeira abertura.",
		closingTitle: "Cole o seu primeiro link.",
		stepsToggle: "Ver os passos",
		demo: {
			get: "Obter",
			downloadVideo: "Baixar vídeo",
			stream: "Vídeo 1",
			allDownloads: "Todos os downloads",
			inProgress: "Em andamento",
			finished: "Concluídos",
			browse: "Navegar",
			general: "Geral",
		},
		waysTitle: "Duas formas de salvar qualquer vídeo",
		ways: [
			{
				title: "Cole um link",
				body: "Cole uma página de vídeo, uma publicação ou a URL direta de um vídeo. O Fetchly lê o link, lista todas as resoluções encontradas e salva em MP4 — ou só o áudio em MP3. Também áudio M4A, playlists e canais inteiros, ou vários links de uma vez.",
			},
			{
				title: "Abra a página",
				body: "Se uma página só revela o vídeo depois de reproduzi-lo, abra-a no navegador integrado do Fetchly. O Fetchly captura a transmissão e a baixa com a sua sessão iniciada.",
			},
		],
		featuresTitle: "Os detalhes",
		features: [
			{
				title: "MP4 que toca em qualquer lugar",
				body: "O vídeo é salvo em H.264 e AAC, então abre diretamente no QuickTime e no iPhone. Ou fique só com o áudio, em MP3. As legendas podem ir dentro do arquivo.",
			},
			{
				title: "Pause, feche, continue depois",
				body: "Os downloads são executados em paralelo. Pause um download ou feche o Fetchly, e ele continuará exatamente de onde parou. A barra de menus mostra quantos faltam.",
			},
			{
				title: "Mantenha suas sessões",
				body: "Vídeos exclusivos para sua conta também podem ser baixados: faça login no navegador integrado ou permita que o Fetchly use as sessões do Safari, Chrome ou Firefox.",
			},
			{
				title: "Nada sai do seu Mac",
				body: "O vídeo vai direto do site para a sua pasta Downloads. Sem servidores intermediários do Fetchly, sem cadastro de conta e sem rastreamento.",
			},
			{
				title: "Totalmente de código aberto",
				body: "Licença MIT, no GitHub. O motor yt-dlp é atualizado diariamente para acompanhar as mudanças de cada plataforma.",
			},
			{
				title: "Conteúdos não suportados",
				body: "Transmissões protegidas por DRM anticópia (como Netflix ou Disney+) continuam criptografadas e não podem ser salvas. O Fetchly avisa quando uma página utiliza essa proteção.",
			},
		],
		firstOpenIntro:
			"O Fetchly é grátis e não é notarizado pela Apple, por isso o macOS pede que você confirme uma vez.",
		firstOpenSteps: [
			"Abra o Fetchly.dmg e arraste o Fetchly para a pasta Aplicativos.",
			"Abra o Fetchly. Quando o macOS disser que não consegue verificá-lo, clique em “OK”.",
			"Em Ajustes do Sistema → Privacidade e Segurança, clique em “Abrir Mesmo Assim”.",
			"O Fetchly pedirá para instalar o yt-dlp (cerca de 55 MB). Ao salvar o primeiro vídeo, pedirá também o ffmpeg.",
		],
		legal:
			"Baixe apenas vídeos que você tem o direito de guardar e respeite os termos de cada site.",
	},
};
