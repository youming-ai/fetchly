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
		homeTitle: "Fetchly – Baixe vídeos de graça no Mac",
		homeDescription:
			"Baixe vídeos em MP4 ou salve só o áudio em MP3. O Fetchly é gratuito, tem código aberto e aceita links de mais de 1.800 sites.",
	},
	home: {
		tagline: "Cole um link. Fique com o vídeo.",
		subtitle:
			"Cole um link de um dos mais de 1.800 sites compatíveis ou reproduza o vídeo no navegador integrado do Fetchly. Salve o vídeo em MP4 ou só o áudio em MP3. Vídeos protegidos por DRM não podem ser baixados.",
		download: "Baixar para Mac",
		requirements: "Grátis, para macOS 14 ou posterior com Apple Silicon.",
		unsignedNote: "Versão do GitHub: guia para abrir o app pela primeira vez",
		closingTitle: "Quer salvar seu primeiro vídeo?",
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
		waysTitle: "Duas formas de baixar vídeos",
		ways: [
			{
				title: "Cole um link",
				body: "Cole o link de uma página de vídeo, de uma publicação ou o URL direto do vídeo. Escolha uma das resoluções que o Fetchly encontrar e salve o vídeo em MP4 ou só o áudio em MP3 ou M4A. Você também pode baixar playlists e canais inteiros ou colar vários links de uma vez.",
			},
			{
				title: "Abra a página",
				body: "Se uma página só revela o vídeo depois de reproduzi-lo, abra-a no navegador integrado do Fetchly. O Fetchly captura a transmissão e a baixa com a sua sessão iniciada.",
			},
		],
		featuresTitle: "Os detalhes",
		features: [
			{
				title: "MP4 para QuickTime e iPhone",
				body: "O vídeo é salvo em H.264 e AAC, então abre diretamente no QuickTime e no iPhone. Ou fique só com o áudio, em MP3. As legendas podem ir dentro do arquivo.",
			},
			{
				title: "Pause, feche, continue depois",
				body: "Faça vários downloads ao mesmo tempo. Se você pausar um download ou fechar o Fetchly, poderá retomar de onde parou. A barra de menus mostra quantos downloads ainda faltam.",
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
				body: "Licença GPL-3.0, no GitHub. O motor yt-dlp é atualizado diariamente para acompanhar as mudanças de cada plataforma.",
			},
			{
				title: "Conteúdos não suportados",
				body: "Transmissões protegidas por DRM (como Netflix ou Disney+) continuam criptografadas e não podem ser salvas. O Fetchly avisa quando uma página utiliza essa proteção.",
			},
		],
		firstOpenIntro:
			"Nas versões oficiais do GitHub, o Fetchly é assinado com um certificado Developer ID, e a imagem de disco é notarizada pela Apple antes da publicação.",
		firstOpenSteps: [
			"Abra o Fetchly.dmg e arraste o Fetchly para a pasta Aplicativos.",
			"Abra o Fetchly na pasta Aplicativos.",
			"Se o macOS bloquear o Fetchly, baixe uma nova cópia pelo botão de download acima.",
			"O Fetchly pede permissão para instalar o yt-dlp e o QuickJS. Quando você salva um vídeo pela primeira vez, o app também pede para instalar o ffmpeg.",
		],
		legal:
			"Baixe apenas vídeos que você tem o direito de guardar e respeite os termos de cada site.",
	},
};
