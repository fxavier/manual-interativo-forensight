import type { Action, Block, Chapter, Role, Step } from './types';

const s = (
	shot: string,
	at: string | undefined,
	title: string,
	text: string,
	act: Action = 'look',
): Step => ({
	shot,
	...(at === undefined ? {} : { at }),
	title,
	text,
	act,
});
const p = (text: string): Block => ({ kind: 'p', text });
const h = (text: string): Block => ({ kind: 'h', text });
const ul = (...items: string[]): Block => ({ kind: 'ul', items });
const ol = (...items: string[]): Block => ({ kind: 'ol', items });
const warn = (text: string): Block => ({ kind: 'warn', text });
const table = (head: string[], ...rows: string[][]): Block => ({
	kind: 'table',
	head,
	rows,
});

const MANAGER: Role[] = ['LAB_MANAGER'];
const INTAKE: Role[] = ['OPERATOR', 'LAB_MANAGER'];
const ANALYSIS: Role[] = ['EXAMINER', 'LAB_MANAGER'];
const MEMBERS: Role[] = ['OPERATOR', 'EXAMINER', 'LAB_MANAGER', 'REVIEWER'];
const REPORT: Role[] = ['OPERATOR', 'EXAMINER', 'LAB_MANAGER'];

export const chapters: Chapter[] = [
	{
		id: 'comecar',
		title: 'Antes de começar',
		cover: '50-artefactos',
		topics: [
			{
				id: 'o-que-faz',
				title: 'O que o programa faz',
				intro:
					'O ForenSight extrai, preserva, analisa e relata dados de telemóveis num só computador, sem Internet.',
				body: [
					h('Faz'),
					ul(
						'Extrai um Android ou um iPhone por cabo, e importa ficheiros e pastas.',
						'Cifra e sela tudo o que entra, com o SHA-256 de cada ficheiro.',
						'Analisa mensagens, chamadas, contactos, WhatsApp, imagens e documentos.',
						'Produz relatórios e pacotes que outra pessoa pode verificar.',
					),
					h('Não faz'),
					ul(
						'**Não desbloqueia telefones.** Não contorna PIN, biometria nem bloqueios de conta, e não adivinha palavras-passe.',
						'**Não interpreta leis.** A finalidade e a referência da autorização são texto livre. O programa não as valida nem as exige.',
						//	'**Não garante recuperar o que foi apagado.** O que recupera aparece sempre à parte, com a palavra «Recuperada».',
						'**Não envia nada para fora.** Só sai o que alguém exportar, e fica registado.',
					),
					h('Instalação'),
					ul(
						'A versão certificada é a de Windows 11 de 64 bits. O instalador só aceita uma pasta dentro de Program Files e pede um administrador do Windows.',
						'Antes de instalar, compare o SHA-256 do instalador com o que recebeu por outra via.',
						'Desinstalar o programa não apaga os casos.',
					),
				],
			},
			{
				id: 'janela',
				title: 'A janela de trabalho',
				intro:
					'Todos os ecrãs de um caso têm a mesma organização. Siga os passos para conhecer cada zona.',
				tour: [
					s(
						'50-artefactos',
						undefined,
						'A janela inteira',
						'O cabeçalho em cima, o menu à esquerda, o trabalho ao meio e o estado em baixo.',
					),
					s(
						'50-artefactos',
						'k:context',
						'Caso aberto',
						'Número, referência e estado. O «×» fecha a vista do caso, e não o caso.',
					),
					s(
						'50-artefactos',
						'k:find',
						'Pesquisa rápida',
						'Procura palavras ou um número em todo o caso aberto.',
						'type',
					),
					s(
						'50-artefactos',
						'k:who',
						'Pessoa e perfil',
						'Tudo o que se faz fica em nome da pessoa que tem a sessão aberta.',
					),
					s(
						'50-artefactos',
						'e:nav',
						'Menu',
						'«Geral» existe sempre. As partes do caso só aparecem com um caso aberto, e só as que o seu perfil pode usar.',
						'click',
					),
					s(
						'50-artefactos',
						'#212,132,215,640',
						'Painel da esquerda',
						'Escolhe-se o que se quer ver: importações, tipos ou conversas.',
						'click',
					),
					s(
						'50-artefactos',
						'#430,132,740,720',
						'Lista',
						'A linha escolhida fica azul. As setas do teclado mudam de linha.',
						'click',
					),
					s(
						'50-artefactos',
						'#1178,132,315,720',
						'Pormenor',
						'Tudo o que se sabe do que se escolheu. Este painel pode esconder-se.',
					),
					s(
						'50-artefactos',
						'e:footer',
						'Barra de estado',
						'Cofre, custódia, trabalho em curso, licença, fuso horário e versão.',
					),
				],
				body: [
					p(
						'A largura dos painéis dos lados muda-se com o rato ou com as setas do teclado. O programa segue o tema claro ou escuro do sistema.',
					),
					h('Como ler os sinais'),
					table(
						['Sinal', 'O que quer dizer'],
						['Azul, com um traço à esquerda', 'Está escolhido.'],
						['Bandeira âmbar', 'Alguém marcou.'],
						[
							'Âmbar com triângulo',
							'Pede cuidado. Exemplos: «Recuperada», «Por verificar».',
						],
						['Vermelho', 'Há um problema. Leia o aviso antes de continuar.'],
						[
							'«Não se sabe» ou «Incompleta»',
							'O programa não conseguiu ler tudo. Não conclua que não existe.',
						],
					),
				],
			},
			{
				id: 'perfis',
				title: 'Quem pode fazer o quê',
				intro:
					'Cada conta tem um perfil. O perfil não dá acesso a nenhum caso: para abrir um caso é preciso ser membro dele.',
				body: [
					{ kind: 'roles' },
					p(
						'O administrador vê só o número e o estado de cada caso, e nunca o conteúdo.',
					),
				],
			},
		],
	},
	{
		id: 'primeira-vez',
		title: 'Primeira utilização',
		cover: '10-codigo-recuperacao',
		topics: [
			{
				id: 'primeira-conta',
				title: 'Criar a conta de administrador',
				intro:
					'É o primeiro ecrã de uma instalação nova. Para criar o primeiro caso vão ser precisas pelo menos três pessoas: um administrador, um responsável de laboratório e mais um membro.',
				roles: ['ADMIN'],
				tour: [
					s(
						'01-primeira-conta',
						't:Este computador marca',
						'Confirme a hora',
						'Se estiver errada, acerte o relógio do computador antes de continuar. Os 30 dias experimentais contam a partir daqui.',
					),
					s(
						'01b-primeira-conta-cheia',
						'i:Nome da pessoa',
						'Escreva o nome da pessoa',
						'É o nome que aparece na custódia e nos relatórios.',
						'type',
					),
					s(
						'01b-primeira-conta-cheia',
						'i:Nome de utilizador',
						'Escolha o nome de utilizador',
						'3 a 32 caracteres: letras sem acentos, algarismos, ponto, hífen ou sublinhado.',
						'type',
					),
					s(
						'01b-primeira-conta-cheia',
						'i:Palavra-passe',
						'Escreva a palavra-passe',
						'Pelo menos 12 caracteres. Uma frase é uma boa escolha. Repita-a no campo de baixo.',
						'type',
					),
					s(
						'01b-primeira-conta-cheia',
						'b:Criar conta',
						'Crie a conta',
						'O programa volta ao ecrã de entrada.',
						'click',
					),
					s(
						'02b-entrar-cheio',
						'b:Entrar',
						'Entre com ela',
						'Depois de 5 tentativas erradas, a conta espera 30 segundos. A espera duplica a cada nova falha, até 15 minutos.',
						'click',
					),
				],
				body: [
					warn(
						'A palavra-passe não fica guardada. Se o único administrador a perder, ninguém lha pode repor. Crie logo uma segunda conta de administrador, para outra pessoa.',
					),
				],
			},
			{
				id: 'criar-contas',
				title: 'Criar as contas da equipa',
				intro:
					'Cada pessoa tem a sua conta. A palavra-passe que o administrador recebe só serve para a primeira entrada.',
				roles: ['ADMIN'],
				tour: [
					s(
						'03b-criar-conta',
						'b:Contas',
						'Abra «Contas»',
						'É o ecrã inicial do administrador.',
						'click',
					),
					s(
						'03b-criar-conta',
						'i:Nome da pessoa',
						'Escreva o nome e o utilizador',
						'Os dois campos seguem as mesmas regras da primeira conta.',
						'type',
					),
					s(
						'03b-criar-conta',
						'i:Perfil',
						'Escolha o perfil',
						'Decide o que a pessoa pode fazer. Veja [[perfis|quem pode fazer o quê]].',
						'click',
					),
					s(
						'03b-criar-conta',
						'b:Criar conta',
						'Crie a conta',
						'Aparece uma palavra-passe temporária.',
						'click',
					),
					s(
						'04-palavra-temporaria',
						'e:output',
						'Copie a palavra-passe temporária',
						'Escreva-a em papel e entregue-a em mão. Serve uma só vez e dura 24 horas.',
					),
					s(
						'04-palavra-temporaria',
						'b:Já a copiei',
						'Feche o aviso',
						'Depois disto, a palavra-passe não volta a aparecer.',
						'click',
					),
				],
			},
			{
				id: 'primeira-entrada',
				title: 'Entrar pela primeira vez',
				intro:
					'Cada pessoa entra com a palavra-passe temporária e define logo a sua.',
				tour: [
					s(
						'06b-definir-cheio',
						undefined,
						'Entrou com a temporária',
						'O programa pede logo uma palavra-passe nova. A temporária já não volta a servir.',
					),
					s(
						'06b-definir-cheio',
						'i:Palavra-passe nova',
						'Escreva a palavra-passe nova',
						'Tem de ser diferente da temporária, que outra pessoa conhece.',
						'type',
					),
					s(
						'06b-definir-cheio',
						'b:Definir palavra-passe',
						'Confirme',
						'A sessão abre com o seu perfil.',
						'click',
					),
				],
				body: [
					warn(
						'Se sair antes de definir a sua palavra-passe, a conta fica sem nenhuma. Só o administrador a pode repor.',
					),
				],
			},
			{
				id: 'verificar-chave',
				title: 'Verificar a chave de cada pessoa',
				intro:
					'Cada conta tem uma chave, com um código curto. Até outra pessoa a verificar, a conta não pode receber casos. Isto impede que alguém se faça passar por um colega.',
				tour: [
					s(
						'07-chave-por-verificar',
						'b:Chaves',
						'O dono abre «Chaves»',
						'Na sua própria sessão.',
						'click',
					),
					s(
						'07-chave-por-verificar',
						't:Código:',
						'Comparem o código',
						'A outra pessoa confirma que está com o dono da sessão e que o código no ecrã é o dele.',
					),
					s(
						'08-verificar',
						'b:Verificar com outra pessoa',
						'Abram a verificação',
						'O formulário é para quem verifica, e não para o dono.',
						'click',
					),
					s(
						'08-verificar',
						'i:Nome de utilizador',
						'Quem verifica identifica-se',
						'Escreve o seu próprio nome de utilizador e a sua palavra-passe.',
						'type',
					),
					s(
						'08-verificar',
						'b:Confirmar a chave',
						'Confirme a chave',
						'A sessão continua a ser do dono.',
						'click',
					),
					s(
						'09-chave-verificada',
						'c:A sua chave',
						'Chave verificada',
						'A partir daqui, a pessoa já pode receber casos.',
					),
				],
				body: [
					h('Quem não pode verificar'),
					ul(
						'O próprio dono da chave.',
						'Quem lhe criou ou repôs a conta.',
						'Quem ainda não tem a própria chave verificada. A primeira verificação de todas é a exceção, porque ainda não há ninguém verificado.',
					),
				],
			},
			{
				id: 'chave-recuperacao',
				title: 'Gerar a chave de recuperação',
				intro:
					'Serve para voltar a abrir um caso que mais ninguém consegue abrir. Sem ela não se podem criar casos.',
				roles: MANAGER,
				tour: [
					s(
						'09b-gerar',
						'c:Chave de recuperação',
						'Prepare-se',
						'Tenha papel e caneta à mão, e ninguém por perto. O código aparece uma só vez.',
					),
					s(
						'09b-gerar',
						'b:Gerar chave de recuperação',
						'Gere a chave',
						'Escreva primeiro a sua palavra-passe.',
						'click',
					),
					s(
						'10-codigo-recuperacao',
						'e:output',
						'Copie o código para papel',
						'Não o fotografe nem o guarde num ficheiro.',
					),
					s(
						'10-codigo-recuperacao',
						'b:Já o escrevi em papel',
						'Avance',
						'O código desaparece do ecrã.',
						'click',
					),
					s(
						'11b-testar-cheio',
						'i:Código de recuperação',
						'Escreva-o a partir do papel',
						'Maiúsculas, espaços e hífenes não fazem diferença.',
						'type',
					),
					s(
						'11b-testar-cheio',
						'b:Testar a cópia guardada',
						'Teste a cópia',
						'O teste prova que o papel está certo.',
						'click',
					),
					s(
						'12-chaves-prontas',
						'c:Chave de recuperação',
						'Pronto',
						'Já se podem criar casos. Guarde o papel num local seguro, fora do computador.',
					),
				],
				body: [
					warn(
						'Quem tiver este código abre todos os casos criados com ele. Se o papel se perder, use **Perdi o código: gerar outra chave**.',
					),
				],
			},
			{
				id: 'gerir-contas',
				title: 'Mudar, repor e desativar contas',
				intro:
					'O administrador muda perfis, repõe palavras-passe perdidas e desativa contas. Ninguém o pode fazer na própria conta.',
				roles: ['ADMIN'],
				tour: [
					s(
						'05-contas',
						undefined,
						'A lista de utilizadores',
						'Diz quem verificou cada chave, e quando.',
					),
					s(
						'14-gerir-conta',
						'b:Mudar perfil',
						'Mudar perfil',
						'Um administrador com a chave verificada não pode mudar de perfil. Precisa de uma conta nova.',
						'click',
					),
					s(
						'14b-repor',
						't:Só para quem a perdeu',
						'Repor palavra-passe',
						'A pessoa perde o acesso a todos os casos até alguém o restaurar. Leia o aviso antes de confirmar.',
					),
				],
				body: [
					h('Depois de uma reposição, por esta ordem'),
					ol(
						'A pessoa entra com a palavra-passe temporária e define outra.',
						'Outra pessoa [[verificar-chave|verifica-lhe a chave nova]].',
						'Um membro de cada caso escolhe **Restaurar acesso**, no resumo do caso.',
					),
					warn(
						'Nunca reponha ao mesmo tempo todos os membros que ainda abrem um caso. Ninguém o poderia restaurar, e só restava a chave de recuperação.',
					),
				],
			},
			{
				id: 'bloquear',
				title: 'Bloquear a sessão',
				intro:
					'Bloqueie sempre que se afastar. A sessão também se bloqueia sozinha ao fim de 10 minutos sem uso.',
				tour: [
					s(
						'84-revisor',
						'b:Bloquear',
						'Carregue em «Bloquear»',
						'Uma importação já começada continua.',
						'click',
					),
					s(
						'83-bloqueada',
						'i:Palavra-passe',
						'Para voltar',
						'Escreva a sua palavra-passe e carregue em **Desbloquear**.',
						'type',
					),
					s(
						'83-bloqueada',
						'b:Terminar sessão',
						'Para dar lugar a outra pessoa',
						'Termine a sessão. A outra pessoa entra com a conta dela.',
						'click',
					),
				],
			},
		],
	},
	{
		id: 'casos',
		title: 'Casos',
		cover: '17-caso-novo',
		topics: [
			{
				id: 'criar-caso',
				title: 'Criar um caso',
				intro:
					'Um caso tem sempre pelo menos dois membros, e um deles é responsável de laboratório. Quem não é membro não o vê na lista.',
				roles: INTAKE,
				tour: [
					s(
						'15-casos-vazio',
						'b:Criar caso',
						'Abra «Casos» e carregue em «Criar caso»',
						'Precisa de ter a chave verificada.',
						'click',
					),
					s(
						'16-criar-caso',
						'i:Referência',
						'Referência',
						'O nome por que a equipa conhece o caso. Só os membros o veem.',
						'type',
					),
					s(
						'16-criar-caso',
						'i:Descrição',
						'Descrição e classificação',
						'A classificação é texto livre, segundo as regras do laboratório.',
						'type',
					),
					s(
						'16-criar-caso',
						'i:Número de processo',
						'Número de processo',
						'Opcional. É o número dado por uma entidade externa.',
						'type',
					),
					s(
						'16-criar-caso',
						'i:Segundo membro',
						'Segundo membro',
						'Não precisa de estar presente. Só aparecem pessoas com a chave verificada.',
						'click',
					),
					s(
						'16-criar-caso',
						'b:Criar caso',
						'Crie o caso',
						'O programa gera um número neutro, que é o que se vê fora do caso.',
						'click',
					),
					s(
						'17-caso-novo',
						'k:context',
						'Caso criado',
						'FS-2026-0001 está aberto e pronto a receber evidência.',
					),
				],
			},
			{
				id: 'resumo',
				title: 'Ler o resumo do caso',
				intro:
					'O resumo abre sempre que se abre um caso. Diz o que há, se está íntegro e o que fazer a seguir.',
				roles: MEMBERS,
				tour: [
					s(
						'96-resumo-final',
						'c:Caso',
						'Caso',
						'Os dados e os membros, com o acesso de cada um.',
					),
					s(
						'96-resumo-final',
						'c:Integridade',
						'Integridade',
						'Última verificação, incidentes e estado da custódia.',
					),
					s(
						'96-resumo-final',
						'c:Fontes de evidência',
						'Fontes de evidência',
						'Cada importação e o seu resultado.',
					),
					s(
						'96-resumo-final',
						'c:Por onde começar',
						'Por onde começar',
						'O passo seguinte, com o botão que o faz. Muda à medida que o trabalho avança.',
						'click',
					),
					s(
						'96-resumo-final',
						'#1076,180,408,225',
						'O que se encontrou',
						'Contagens por tipo. O recuperado conta à parte.',
					),
				],
			},
			{
				id: 'membros',
				title: 'Incluir e retirar membros',
				intro:
					'Só um responsável de laboratório que seja membro do caso o pode fazer.',
				roles: MANAGER,
				tour: [
					s(
						'18-incluir-membro',
						'b:Gerir caso',
						'Abra «Gerir caso»',
						'Está no resumo do caso, por baixo dos membros.',
						'click',
					),
					s(
						'18-incluir-membro',
						'i:Pessoa',
						'Escolha a pessoa',
						'Só aparecem pessoas com a chave verificada.',
						'click',
					),
					s(
						'18-incluir-membro',
						'b:Incluir membro',
						'Inclua-a',
						'Passa a ver tudo o que já está no caso.',
						'click',
					),
					s(
						'18-incluir-membro',
						'b:Retirar membro',
						'Ou retire alguém',
						'A pessoa deixa de abrir o caso, mas isso não apaga o que já tenha copiado.',
						'click',
					),
					s(
						'19-membros',
						'c:Caso',
						'Confirme a lista',
						'Quatro membros, todos com acesso.',
					),
				],
				body: [
					p(
						'O último responsável de laboratório não pode ser retirado, e o caso nunca fica com menos de dois membros.',
					),
				],
			},
		],
	},
	{
		id: 'extrair',
		title: 'Extrair e importar',
		cover: '22b-telefone-inteiro',
		topics: [
			{
				id: 'preparar-telefone',
				title: 'Preparar o telefone',
				intro:
					'Antes de ligar o cabo, isole o telefone da rede, segundo as regras do laboratório. Deixe ligado só um telefone de cada vez.',
				roles: INTAKE,
				tour: [
					s(
						'20-origem',
						'b:Como preparar o telefone',
						'Abra «Como preparar o telefone»',
						'O programa tem estes passos sempre à mão.',
						'click',
					),
					s(
						'21-preparar',
						'#212,262,1060,150',
						'Android',
						'Ligue a depuração USB nas opções de programador. O caminho até lá muda com a marca.',
					),
					s(
						'21-preparar',
						'#212,418,1060,190',
						'iPhone',
						'É preciso saber o código do telefone, e tocar em «Confiar».',
					),
				],
				body: [
					h('Android'),
					ol(
						'Abra Definições › Acerca do telefone › Informações do software e toque sete vezes em «Número de compilação».',
						'Abra «Opções de programador» e ligue «Depuração USB».',
						'Ligue um cabo que passe dados e mantenha o telefone desbloqueado.',
						'Aceite «Permitir depuração USB?» no telefone.',
						'No fim, escolha «Revogar autorizações de depuração USB» e desligue a depuração.',
					),
					h('iPhone'),
					ol(
						'No Windows, instale primeiro o «Dispositivos Apple», da Microsoft Store, ou o iTunes.',
						'Ligue o cabo, desbloqueie o iPhone, toque em «Confiar» e escreva o código dele.',
						'Em Definições › Ecrã e brilho › Bloqueio automático, escolha «Nunca» até a extração acabar.',
						'Mantenha-o a carregar. Um backup grande demora horas.',
					),
				],
			},
			{
				id: 'extrair-android',
				title: 'Extrair um Android',
				intro:
					'São quatro passos: escolher a origem, descrever, rever o plano e importar. O programa só faz leituras no telefone.',
				roles: INTAKE,
				tour: [
					s(
						'20-origem',
						'b:Extrair de um telefone',
						'Escolha «Extrair de um telefone»',
						'Desbloqueie o telefone e aceite o que ele perguntar.',
						'click',
					),
					s(
						'22b-telefone-inteiro',
						't:telefone: ',
						'Confira o telefone',
						'Modelo, sistema, número de série e a diferença entre os relógios. Aqui o telefone está 41 segundos adiantado.',
					),
					s(
						'22b-telefone-inteiro',
						'e:fieldset',
						'Escolha o que se extrai',
						'Tire o visto do que não quer. O que deixar no telefone fica registado.',
						'click',
					),
					s(
						'22b-telefone-inteiro',
						'i:Origem',
						'Escreva a origem',
						'De onde vem o telefone. É obrigatória e fica na cadeia de custódia.',
						'type',
					),
					s(
						'22b-telefone-inteiro',
						'b:Continuar: rever o plano',
						'Reveja o plano',
						'A finalidade e a referência da autorização são opcionais.',
						'click',
					),
					s(
						'23-plano',
						'c:Plano da importação',
						'Leia tudo',
						'Depois de confirmar, estes dados já não se corrigem.',
					),
					s(
						'23-plano',
						'b:Confirmar e importar',
						'Confirme',
						'Fica registado que foi a pessoa da sessão quem confirmou.',
						'click',
					),
					s(
						'25-importado',
						'c:Última importação',
						'Terminou',
						'«21 ficheiros selados de 21»: não faltou nada.',
					),
				],
				body: [
					h('O que sai de um Android'),
					p(
						'SMS, chamadas, contactos, fotografias, vídeos, documentos, os ficheiros do WhatsApp e as cópias cifradas dele.',
					),
					h('O que não sai'),
					p(
						'A pasta privada do WhatsApp, as mensagens e chamadas já apagadas, e os outros perfis do telefone, como o de trabalho. Das MMS saem os dados, mas não se mostram como mensagens.',
					),
					p(
						'Se quem extraiu puder analisar, os contactos, as SMS e as chamadas analisam-se logo a seguir.',
					),
				],
			},
			{
				id: 'durante-importacao',
				title: 'Durante a importação',
				intro:
					'Pode trabalhar noutros ecrãs, bloquear a sessão ou sair dela. Só corre um trabalho de cada vez.',
				roles: INTAKE,
				tour: [
					s(
						'24-a-importar',
						'c:A importar',
						'Acompanhe o progresso',
						'Não feche a aplicação nem desligue o cabo.',
					),
					s(
						'24-a-importar',
						'#408,870,236,26',
						'Também na barra de estado',
						'Vê-se em qualquer ecrã.',
					),
					s(
						'24-a-importar',
						'b:Cancelar a importação',
						'Se precisar de parar',
						'O que já está selado fica no caso.',
						'click',
					),
					s(
						'24b-cancelada',
						'c:Última importação',
						'O resultado diz o que faltou',
						'Cada ficheiro que não entrou tem o motivo.',
					),
				],
				body: [
					h('O que quer dizer cada estado'),
					table(
						['Estado', 'O que quer dizer', 'O que fazer'],
						[
							'Completa',
							'Todos os ficheiros foram selados.',
							'Continuar para a análise.',
						],
						[
							'Parcial',
							'Alguns não entraram.',
							'Ver em «Problemas» quais e porquê.',
						],
						[
							'Cancelada',
							'Alguém a parou.',
							'O que já estava selado serve. Repetir se for preciso.',
						],
						[
							'Interrompida',
							'A aplicação ou o computador pararam.',
							'Abrir o programa outra vez: ele apura o que ficou.',
						],
						['Falhou', 'Não entrou nada.', 'Ler o motivo e repetir.'],
					),
				],
			},
			{
				id: 'extrair-iphone',
				title: 'Extrair um iPhone',
				intro:
					'De um iPhone sai sempre um backup completo: não se escolhem partes.',
				roles: INTAKE,
				tour: [
					s(
						'89-iphone',
						't:Este iPhone não tem palavra-passe',
						'Veja se já há palavra-passe do backup',
						'Sem ela, a Apple deixa de fora o registo de chamadas.',
					),
					s(
						'89-iphone',
						't:Pôr uma palavra-passe temporária',
						'Decida sobre a palavra-passe temporária',
						'Traz também as chamadas. É uma alteração no telefone, e fica na custódia.',
						'click',
					),
					s(
						'89-iphone',
						'i:Origem',
						'Escreva a origem',
						'Como num Android, é obrigatória.',
						'type',
					),
					s(
						'90-iphone-plano',
						'b:Confirmar e importar',
						'Confirme o plano',
						'Fique ao pé do iPhone: ele pode pedir o código para começar.',
						'click',
					),
					s(
						'91-iphone-fim',
						'c:Última importação',
						'Terminou',
						'Falta [[abrir-backup|abrir o backup]] e analisar o que lá está.',
					),
				],
				body: [
					table(
						['Situação do iPhone', 'O que acontece'],
						[
							'Já tem palavra-passe do backup',
							'O backup sai cifrado, e só se abre com ela. Extraia na mesma e peça-a ao dono.',
						],
						[
							'Não tem palavra-passe',
							'Saem mensagens, WhatsApp, contactos e fotografias. As chamadas ficam de fora.',
						],
						[
							'Não tem, e aceita-se uma temporária',
							'Saem também as chamadas. O programa põe a palavra-passe e tira-a no fim.',
						],
					),
					warn(
						'Se o cabo se soltar, a palavra-passe temporária pode ficar no telefone. Antes de o devolver, abra essa importação em **Evidência** e carregue em **Tirar a palavra-passe agora**.',
					),
					p(
						'Não saem as fotografias que só estão no iCloud, o correio, nem o que as aplicações excluem do backup.',
					),
				],
			},
			{
				id: 'importar-pasta',
				title: 'Importar um ficheiro ou uma pasta',
				intro:
					'O percurso é o mesmo, sem o telefone. Os originais só são lidos.',
				roles: INTAKE,
				tour: [
					s(
						'20-origem',
						'b:Importar pasta',
						'Escolha «Importar pasta»',
						'Ou «Importar ficheiro», para um só.',
						'click',
					),
					s(
						'26-pasta',
						'i:Origem',
						'Descreva de onde vem',
						'Por cima vê-se quantos ficheiros há e quanto ocupam.',
						'type',
					),
					s(
						'27-pasta-plano',
						'b:Confirmar e importar',
						'Reveja e confirme',
						'Se houver ficheiros que não vão entrar, o plano diz quais e porquê.',
						'click',
					),
				],
				body: [
					ul(
						'Importe a **pasta inteira** de um backup de iPhone. Sem o «Manifest.db» e o «Manifest.plist», não se abre.',
						'Uma base de dados com ficheiros «-wal» ou «-journal» ao lado deve vir com eles. É lá que podem estar as mensagens mais recentes e as apagadas.',
						'Cabem 500 000 ficheiros em cada importação. Com mais, importe as subpastas uma a uma.',
					),
				],
			},
		],
	},
	{
		id: 'evidencia',
		title: 'Evidência',
		cover: '41-ficheiro-marcado',
		topics: [
			{
				id: 'identificar',
				title: 'Identificar os ficheiros pelo conteúdo',
				intro:
					'O nome de um ficheiro pode enganar. Identificar vê o que ele é pelos bytes. É o primeiro passo a dar, porque os documentos só se leem depois.',
				roles: ANALYSIS,
				tour: [
					s(
						'35-identificar',
						'r:Pen entregue',
						'Escolha a importação',
						'À esquerda, em «Evidência».',
						'click',
					),
					s(
						'35-identificar',
						'b:Identificar 12 ficheiros',
						'Carregue em «Identificar»',
						'Pode parar quando quiser, e continuar mais tarde.',
						'click',
					),
					s(
						'36-tipos-Pen',
						'r:foto_antiga.jpg',
						'Extensão diferente',
						'Este ficheiro chama-se .jpg, mas é um PDF. Também acontece em aplicações normais.',
					),
					s(
						'36-tipos-Pen',
						'r:contas.pdf',
						'Cifrado',
						'A estrutura do ficheiro prova-o.',
					),
					s(
						'36-tipos-Pen',
						'r:dados.bin',
						'Possível cifra',
						'Os dados parecem ao acaso. Pode ser cifra, ou só compressão.',
					),
				],
				body: [
					p(
						'«Sem sinais vistos» não quer dizer que o ficheiro não esteja cifrado. «Não reconhecido» quer dizer que o programa não conhece o formato.',
					),
				],
			},
			{
				id: 'ler-documentos',
				title: 'Ler os documentos e as imagens',
				intro:
					'Guarda o texto dos documentos e o que as fotografias dizem de si próprias. Só depois a pesquisa os encontra.',
				roles: ANALYSIS,
				tour: [
					s(
						'36-tipos-Pen',
						'b:Ler 5 documentos',
						'Carregue em «Ler documentos»',
						'Na importação, por baixo dos tipos de ficheiro.',
						'click',
					),
					s(
						'37-documentos-Pen',
						'#1195,654,278,73',
						'Veja o que ficou por ler',
						'Num ficheiro com palavra-passe, o programa não tenta nenhuma.',
					),
					s(
						'33-evidencia-telefone',
						'b:Ler data, local',
						'Leia também as imagens',
						'Traz a data, o local e a câmara de cada fotografia.',
						'click',
					),
					s(
						'38-exif-Pen',
						't:3 imagens; 1 com data',
						'Resultado',
						'Muitas imagens não têm estes dados. É normal nas que vêm do WhatsApp.',
					),
				],
				body: [
					ul(
						'Leem-se PDF, DOCX, XLSX, PPTX, texto simples, e a lista do que há nos ZIP.',
						'Não se leem DOC, XLS, PPT, RTF nem ODF.',
						'O texto que está dentro de uma imagem, ou num PDF digitalizado, também não.',
					),
				],
			},
			{
				id: 'ver-ficheiro',
				title: 'Ver e marcar um ficheiro',
				intro:
					'O pormenor tem o caminho, o tamanho, o SHA-256, o tipo, as cópias e o texto do ficheiro.',
				roles: MEMBERS,
				tour: [
					s(
						'40-ficheiro-pdf',
						'r:lista_viaturas.pdf',
						'Escolha o ficheiro',
						'O pormenor abre à direita.',
						'click',
					),
					s(
						'40-ficheiro-pdf',
						'b:Marcar',
						'Marque-o, se interessar',
						'Um ficheiro marcado vai para o relatório. A nota é opcional.',
						'click',
					),
					s(
						'41-ficheiro-marcado',
						't:Marcado. Lista',
						'A marca tem autor e data',
						'Nunca se mistura com a evidência. A bandeira aparece também na lista.',
					),
					s(
						'41-ficheiro-marcado',
						'b:Verificar',
						'Verificar só este ficheiro',
						'Confirma que o que está no cofre é o que foi selado.',
						'click',
					),
					s(
						'42-ficheiro-zip',
						'r:arquivo.zip',
						'Um ZIP',
						'Vê-se a lista do que tem dentro, mas nada se abre.',
					),
				],
				body: [
					p(
						'**Mostrar as imagens** mostra uma cópia feita para o ecrã. O original não muda. Só um examinador ou um responsável de laboratório pode marcar.',
					),
				],
			},
			{
				id: 'copias',
				title: 'Filtrar e encontrar cópias',
				intro:
					'Encontra o mesmo ficheiro em sítios diferentes do caso, como o telefone e uma pen.',
				roles: MEMBERS,
				tour: [
					s(
						'45-copias',
						'b:Todas as importações',
						'Escolha «Todas as importações»',
						'Para ver o caso inteiro.',
						'click',
					),
					s(
						'45-copias',
						'i:Cópias idênticas',
						'Ligue «Cópias idênticas»',
						'O mesmo SHA-256 e o mesmo tamanho.',
						'click',
					),
					s(
						'45-copias',
						'b:Procurar',
						'Aplique',
						'**Limpar filtros** volta ao princípio.',
						'click',
					),
					s(
						'45-copias',
						'r:IMG_20261203_101512.jpg',
						'A mesma fotografia, duas vezes',
						'Cada cópia continua na lista, com a sua origem.',
					),
				],
			},
			{
				id: 'listas-hashes',
				title: 'Usar listas de hashes',
				intro:
					'Uma lista de hashes serve para encontrar ficheiros já conhecidos.',
				roles: ANALYSIS,
				tour: [
					s(
						'43-juntar-lista',
						'i:Nome da lista',
						'Dê um nome à lista',
						'O nome, a versão e a origem ficam na cadeia de custódia.',
						'type',
					),
					s(
						'43-juntar-lista',
						'b:Escolher o ficheiro da lista',
						'Escolha o ficheiro',
						'Tem de ser texto, com um SHA-256 em cada linha e mais nada.',
						'click',
					),
					s(
						'44-lista-junta',
						'b:Lista de exemplo',
						'Veja quantas linhas serviram',
						'O programa conta as que recusou.',
					),
					s(
						'45-copias',
						'i:Lista de hashes',
						'Filtre pela lista',
						'Mostra os ficheiros do caso que lá estão.',
						'click',
					),
				],
				body: [
					p(
						'Estar numa lista não diz o que o ficheiro é. Não estar em nenhuma não diz nada sobre ele. Uma lista não se apaga: pode **Deixar de usar**.',
					),
				],
			},
			{
				id: 'verificar-integridade',
				title: 'Verificar a integridade',
				intro:
					'Volta a ler cada ficheiro selado e compara-o com o que ficou registado. Faça-o antes de exportar.',
				roles: MEMBERS,
				tour: [
					s(
						'45-copias',
						'b:Verificar todo o caso',
						'Carregue em «Verificar todo o caso»',
						'Em «Evidência», à esquerda. Pode demorar.',
						'click',
					),
					s(
						'46-verificado',
						't:Todo o caso, em',
						'Leia o resultado',
						'33 objetos de 33, sem incidentes.',
					),
				],
				body: [
					warn(
						'Se aparecer um incidente, não apague nada. O ficheiro no cofre já não é o que foi selado, ou não se conseguiu ler. O aviso fica mesmo que outra verificação corra bem.',
					),
				],
			},
			{
				id: 'anular',
				title: 'Anular uma importação',
				intro:
					'Para uma importação feita por engano. O conteúdo deixa de se abrir e de sair, mas nada é apagado.',
				roles: MANAGER,
				tour: [
					s(
						'87-anular',
						'i:Motivo',
						'Escreva o motivo',
						'Escolha a importação e abra **Anular a importação**, ao fundo da direita.',
						'type',
					),
					s(
						'88-anulada',
						't:Importação anulada em',
						'Fica à vista de todos',
						'Quem anulou, quando e porquê.',
					),
					s(
						'88-anulada',
						'b:Desfazer a anulação',
						'Pode voltar atrás',
						'O conteúdo volta a contar. A anulação e o motivo continuam na custódia.',
						'click',
					),
				],
			},
		],
	},
	{
		id: 'analisar',
		title: 'Analisar e pesquisar',
		cover: '57b-dia',
		topics: [
			{
				id: 'analisar-telefone',
				title: 'Analisar mensagens, chamadas e contactos',
				intro:
					'A pesquisa só encontra o que já foi analisado. O resumo do caso diz sempre o que falta.',
				roles: ANALYSIS,
				tour: [
					s(
						'30-resumo-examinador',
						'b:Analisar o que falta',
						'Carregue em «Analisar o que falta»',
						'No resumo do caso.',
						'click',
					),
					s(
						'32-resumo-analisado',
						'#920,214,325,185',
						'Veja o que se encontrou',
						'Os contactos dão nome aos números das mensagens.',
					),
					s(
						'32-resumo-analisado',
						'#927,146,183,28',
						'Siga para o passo seguinte',
						'Aqui, falta abrir a [[abrir-whatsapp|cópia do WhatsApp]].',
						'click',
					),
				],
				body: [
					table(
						['Origem', 'Como se analisa'],
						['Android extraído', '**Analisar o que falta**, no resumo.'],
						[
							'Cópia cifrada do WhatsApp',
							'[[abrir-whatsapp|Com a chave dela.]]',
						],
						[
							'Backup de iPhone',
							'[[abrir-backup|Abrir o backup, e depois analisar cada base.]]',
						],
						[
							'Base de dados importada',
							'Em **Evidência**, escolher o ficheiro e carregar em **Analisar**.',
						],
					),
				],
			},
			{
				id: 'abrir-whatsapp',
				title: 'Abrir uma cópia cifrada do WhatsApp',
				intro:
					'O WhatsApp guarda cópias cifradas no telefone. Só se abrem com a chave delas: o programa não a procura nem a adivinha.',
				roles: ANALYSIS,
				tour: [
					s(
						'34-abrir-whatsapp',
						'i:Cópia',
						'Escolha a cópia',
						'«msgstore.db» é a mais recente. As que têm uma data podem ter mensagens que já foram apagadas.',
						'click',
					),
					s(
						'34-abrir-whatsapp',
						'i:Ou a chave de 64',
						'Dê a chave',
						'O ficheiro da chave, ou os 64 algarismos e letras. Só uma das duas coisas. A chave não fica guardada.',
						'type',
					),
					s(
						'34-abrir-whatsapp',
						'b:Abrir a cópia',
						'Abra a cópia',
						'A análise começa logo.',
						'click',
					),
					s(
						'34b-whatsapp-aberto',
						'b:Mensagens 74',
						'Mensagens na base',
						'Também chamadas e pessoas dos grupos.',
					),
					s(
						'34b-whatsapp-aberto',
						'b:Mensagens 2',
						'E mensagens apagadas',
						'Veja [[recuperados|o que foi recuperado]].',
					),
				],
				body: [
					p(
						'Uma «crypt14» só se abre com o ficheiro «key» do mesmo telefone. Uma cópia protegida com palavra-passe não se abre aqui.',
					),
				],
			},
			{
				id: 'abrir-backup',
				title: 'Abrir um backup de iPhone',
				intro:
					'Abrir o backup só lê a lista dos ficheiros. As mensagens só contam depois de analisar cada base.',
				roles: ANALYSIS,
				tour: [
					s(
						'92-backup',
						'b:Abrir o backup',
						'Abra o backup',
						'Em «Evidência», na importação do iPhone. Se estiver cifrado, escreva primeiro a palavra-passe dele.',
						'click',
					),
					s(
						'94-backup-mensagens',
						'b:Mensagens',
						'Use os atalhos',
						'Mensagens, chamadas, contactos, WhatsApp, e fotografias e vídeos.',
						'click',
					),
					s(
						'94-backup-mensagens',
						'b:Analisar',
						'Analise cada base',
						'Um a um, os ficheiros que interessam.',
						'click',
					),
					s(
						'95-iphone-sms',
						'c:Conteúdo',
						'As SMS do iPhone',
						'A partir daqui entram na pesquisa, com as dos outros telefones.',
					),
				],
			},
			{
				id: 'pesquisar',
				title: 'Pesquisar em todo o caso',
				intro:
					'Com todos os campos vazios, vê-se a cronologia: mensagens e chamadas, da mais recente para a mais antiga.',
				roles: MEMBERS,
				tour: [
					s(
						'51-pesquisa',
						'i:Palavras',
						'Escreva as palavras',
						'Aparece o que tiver todas, com ou sem acentos.',
						'type',
					),
					s(
						'51-pesquisa',
						'i:Importação',
						'Escolha uma importação',
						'Para ver só um telefone, e evitar repetições.',
						'click',
					),
					s(
						'51-pesquisa',
						'b:Procurar',
						'Procure',
						'O total está por cima da lista.',
						'click',
					),
					s(
						'51-pesquisa',
						'r:Já fiz o depósito',
						'Escolha um resultado',
						'O pormenor diz de quem é, quando foi e de onde veio.',
						'click',
					),
					s(
						'53-juntar-ficheiros',
						'b:Ficheiros',
						'Junte ficheiros e imagens',
						'Procura também nos nomes, no texto dos documentos e nas datas das fotografias.',
						'click',
					),
					s(
						'54-documento-encontrado',
						'c:Onde está o que procurou',
						'A palavra dentro de um PDF',
						'Diz em que página está.',
					),
					s(
						'54-documento-encontrado',
						'#446,270,514,47',
						'O que ficou de fora',
						'Abra «Ver o que faltou» para saber em que ficheiros não se procurou por dentro.',
					),
				],
				body: [
					table(
						['Filtro', 'Como usar'],
						[
							'Palavras',
							'Mesmo dentro de outras palavras. No texto, no assunto, nos ficheiros e nos números.',
						],
						[
							'Pessoa',
							'Um nome dos contactos, um número, ou parte dele. Se não encontrar, procure só os últimos algarismos.',
						],
						[
							'Desde / Até ao dia',
							'Dias inteiros, no fuso do computador. O que não tem data fica de fora, e é contado.',
						],
						[
							'Aplicação',
							'A de que é a base: Telefone Android, iPhone ou WhatsApp.',
						],
					),
					p(
						'Os tipos, à esquerda, mantêm os filtros que já escolheu. Se a lista ficar vazia, carregue em **Limpar filtros**.',
					),
				],
			},
			{
				id: 'recuperados',
				title: 'Ver o que foi recuperado',
				intro:
					'São registos encontrados em espaço que a base já não usa, ou em versões antigas dela.',
				roles: MEMBERS,
				tour: [
					s(
						'56-recuperados',
						'#212,320,215,190',
						'Escolha em «Recuperado»',
						'À esquerda, separado do que está na base.',
						'click',
					),
					s(
						'56-recuperados',
						'r:O número d',
						'Cada um tem o aviso',
						'«Recuperada» aparece na lista e no pormenor.',
					),
					s(
						'56-recuperados',
						'c:Origem',
						'Veja de onde veio',
						'A situação, a base e a posição exata.',
					),
				],
				body: [
					warn(
						'Um registo recuperado é um indício. Pode ter erros, ou ser uma versão antiga de outro. Confirme-o antes de tirar conclusões.',
					),
				],
			},
			{
				id: 'marcar',
				title: 'Marcar e escrever notas',
				intro: 'É o que está marcado que vai para o relatório.',
				roles: ANALYSIS,
				tour: [
					s(
						'51-pesquisa',
						'b:Marcar',
						'Escolha o registo e carregue em «Marcar»',
						'Escreva uma nota, se quiser, e guarde.',
						'click',
					),
					s(
						'52-marcado',
						'c:Marca e nota',
						'Fica com o seu nome e a data',
						'Pode mudar a nota ou tirar a marca. As versões anteriores ficam no caso.',
					),
					s(
						'55-marcados',
						'b:Marcados',
						'Veja tudo o que está marcado',
						'Registos e ficheiros aparecem juntos. É a melhor revisão antes de exportar.',
						'click',
					),
				],
			},
			{
				id: 'linha-do-tempo',
				title: 'Linha do tempo',
				intro: 'Mostra quantas mensagens e chamadas houve por dia e por hora.',
				roles: MEMBERS,
				tour: [
					s(
						'57-linha-tempo',
						'i:Importação',
						'Escolha a importação',
						'E carregue em **Contar**.',
						'click',
					),
					s(
						'57b-dia',
						'#235,205,955,140',
						'Carregue num dia',
						'Cada coluna é um botão. O dia 5 está escolhido.',
						'click',
					),
					s(
						'57b-dia',
						'r:Tudo. Encontramo-nos',
						'Os registos desse dia',
						'Aparecem por baixo dos gráficos.',
					),
				],
				body: [
					warn(
						'Os dias e as horas deste ecrã são em UTC, e não a hora de Moçambique.',
					),
					{ kind: 'utc' },
				],
			},
			{
				id: 'ligacoes',
				title: 'Ligações entre pessoas',
				intro: 'Mostra quem comunicou com quem, e quantas vezes.',
				roles: MEMBERS,
				tour: [
					s(
						'58-ligacoes',
						'r:Este telefone Delfim',
						'Escolha uma ligação',
						'Junta o telefone a uma pessoa, ou uma pessoa a um grupo.',
						'click',
					),
					s(
						'58-ligacoes',
						'b:Ver os registos',
						'Peça as provas',
						'Abre as mensagens e chamadas que a provam.',
						'click',
					),
					s(
						'58c-registos',
						'b:Voltar às ligações',
						'Quatro mensagens e três chamadas',
						'Por dia, por hora e uma a uma. Volte à lista quando acabar.',
						'click',
					),
					s(
						'58b-desenho',
						'#225,265,960,250',
						'O mesmo, em desenho',
						'Pessoas à esquerda, telefone ao meio, grupos à direita. As linhas mais grossas têm mais registos.',
					),
				],
				body: [
					p(
						'Estar no mesmo grupo não liga duas pessoas. O recuperado não conta aqui. O programa só dá números: não diz quem é importante.',
					),
				],
			},
		],
	},
	{
		id: 'conversas',
		title: 'Conversas e imagens',
		cover: '59b-conversa-imagem',
		topics: [
			{
				id: 'ver-conversas',
				title: 'Ler uma conversa',
				intro:
					'Mostra as mensagens e chamadas de uma análise, juntas por pessoa ou grupo.',
				roles: MEMBERS,
				tour: [
					s(
						'59b-conversa-imagem',
						'i:Análise',
						'Escolha a análise',
						'SMS, WhatsApp ou chamadas.',
						'click',
					),
					s(
						'59b-conversa-imagem',
						'#216,208,212,98',
						'Escolha a conversa',
						'As mensagens recuperadas abrem-se à parte.',
						'click',
					),
					s(
						'59b-conversa-imagem',
						'b:Esconder as imagens',
						'Mostre as imagens',
						'Só aparecem quando as pede. Aqui já estão à vista, e o mesmo botão serve para as esconder.',
						'click',
					),
					s(
						'59b-conversa-imagem',
						'#655,345,485,385',
						'A mensagem e a fotografia dela',
						'As enviadas ficam à direita e as recebidas à esquerda.',
					),
				],
				body: [
					p(
						'Os nomes vêm dos contactos da mesma importação. Se só aparecerem números, analise os contactos.',
					),
					warn(
						'Um vídeo ou um áudio abre tal como veio, com **Abrir o vídeo** ou **Abrir o áudio**. É menos seguro do que ver uma imagem: abra só o que precisar.',
					),
				],
			},
			{
				id: 'ver-imagens',
				title: 'Ver as imagens',
				intro:
					'Miniaturas de todas as imagens de uma importação, com a data, o local e a câmara.',
				roles: MEMBERS,
				tour: [
					s(
						'60-imagens',
						'b:Esconder as imagens',
						'Mostre as imagens',
						'Até lá, só se veem os nomes e as datas. Aqui já estão à vista, e o mesmo botão serve para as esconder.',
						'click',
					),
					s(
						'60-imagens',
						'#232,198,152,184',
						'Escolha uma',
						'Primeiro vêm as que têm local.',
						'click',
					),
					s(
						'60-imagens',
						'c:Datas',
						'Leia a data com cuidado',
						'É a do relógio da câmara, e pode estar errada.',
					),
				],
				body: [
					ul(
						'**Local:** latitude e longitude, se a imagem as tiver.',
						'**Sem EXIF:** normal em imagens recebidas por WhatsApp. Não quer dizer que foi alterada.',
						'Mostram-se JPEG, PNG, WebP, GIF e BMP. O HEIC do iPhone ainda não: para o ver, exporte-o num pacote.',
					),
				],
			},
			{
				id: 'imagens-parecidas',
				title: 'Procurar imagens parecidas',
				intro:
					'Encontra a mesma fotografia com outra compressão, outro tamanho ou um pequeno corte.',
				roles: MEMBERS,
				tour: [
					s(
						'60-imagens',
						undefined,
						'Escolha uma imagem',
						'E carregue em **Procurar parecidas no caso**, no pormenor dela.',
						'click',
					),
					s(
						'61-comparar',
						'b:Comparar',
						'Compare as que faltam',
						'Só é preciso da primeira vez. Quem o faz é um examinador ou um responsável de laboratório.',
						'click',
					),
					s(
						'62-parecidas',
						'c:Imagens parecidas',
						'Veja o resultado',
						'«Cópia idêntica» é o mesmo ficheiro. «Parecida» tem de ser vista por uma pessoa.',
					),
				],
				body: [
					p(
						'Páginas de texto e desenhos simples confundem-se muitas vezes. Junto dos resultados, o programa diz sempre quantas imagens não comparou, e porquê.',
					),
				],
			},
			{
				id: 'analises',
				title: 'Análises por ficheiro',
				intro:
					'Tem tudo o que o programa leu, ficheiro a ficheiro. Serve para confirmar um resultado na origem.',
				roles: MEMBERS,
				tour: [
					s(
						'34b-whatsapp-aberto',
						'b:Artefactos',
						'Artefactos',
						'Mensagens, chamadas, contactos e pessoas dos grupos.',
						'click',
					),
					s(
						'34b-whatsapp-aberto',
						'c:Origem',
						'A origem de cada registo',
						'A tabela, a linha e a posição no ficheiro.',
					),
					s(
						'65-resumo-avisos',
						'b:Resumo e avisos',
						'Resumo e avisos',
						'O que não se conseguiu ler, e que leitor foi usado. Veja-o sempre que a análise tiver avisos.',
						'click',
					),
					s(
						'66-tabelas',
						'b:Tabelas em bruto',
						'Tabelas em bruto',
						'Todas as linhas da base, tal como lá estão. Carregue num número para as ver.',
						'click',
					),
				],
			},
			{
				id: 'comparar-copias',
				title: 'Comparar duas cópias da mesma base',
				intro: 'Mostra o que pode ter sido apagado entre duas datas.',
				roles: MEMBERS,
				tour: [
					s(
						'63-analise',
						'b:Comparar',
						'Abra a cópia mais antiga',
						'E escolha o separador «Comparar».',
						'click',
					),
					s(
						'64-comparar',
						'i:A outra cópia',
						'Escolha a mais recente',
						'As duas têm de estar analisadas neste caso.',
						'click',
					),
					s(
						'64-comparar',
						'i:O que comparar',
						'Escolha o que comparar',
						'Um tipo de cada vez.',
						'click',
					),
					s(
						'64-comparar',
						'b:Comparar com outra cópia',
						'Compare',
						'Só se compara o que está na base.',
						'click',
					),
					s(
						'64-comparar',
						'r:05/12/26, 12:09',
						'Duas mensagens desapareceram',
						'Estavam na cópia de dia 5 e já não estão na de dia 15.',
					),
				],
				body: [
					p(
						'Uma mensagem em falta pode ter sido apagada, alterada, ou nunca ter chegado à outra cópia. Veja também se está entre as [[recuperados|recuperadas]].',
					),
				],
			},
		],
	},
	{
		id: 'relatorio',
		title: 'Relatório e exportação',
		cover: '51-relatorio-pdf',
		topics: [
			{
				id: 'exportar-relatorio',
				title: 'Exportar o relatório',
				intro:
					'Leva os dados do caso, os hashes, o que está marcado com as notas, e a custódia. Não leva o conteúdo dos ficheiros.',
				roles: REPORT,
				tour: [
					s(
						'55-marcados',
						'b:Marcados',
						'Confirme os marcados',
						'Em «Artefactos e pesquisa». É o que vai no relatório.',
						'click',
					),
					s(
						'70-relatorio',
						'c:Escolher o que sai',
						'Escolha as importações',
						'Em «Relatório e exportação».',
						'click',
					),
					s(
						'70-relatorio',
						'b:Ver o que sai',
						'Peça para ver o que sai',
						'Só depois se pode exportar.',
						'click',
					),
					s(
						'71-ver-o-que-sai',
						'c:O que sai',
						'Leia as duas listas',
						'O que ficar de fora é declarado no relatório.',
					),
					s(
						'71b-palavra',
						'b:Escolher a pasta e exportar',
						'Escreva a palavra-passe e exporte',
						'A exportação fica na custódia, em seu nome.',
						'click',
					),
					s(
						'72-relatorio-guardado',
						't:SHA-256: ',
						'Copie o SHA-256',
						'Entregue-o por outra via. Quem recebe confirma com ele que o ficheiro não mudou.',
					),
					s(
						'51-relatorio-pdf',
						undefined,
						'O PDF',
						'Separa os registos que estão nas bases dos que foram recuperados. As datas são em UTC.',
					),
				],
				body: [
					p(
						'Saem dois ficheiros: um «.json», que é a referência, e um PDF feito dele, para ler e imprimir. Nenhum dos dois sai cifrado.',
					),
				],
			},
			{
				id: 'exportar-pacote',
				title: 'Exportar um pacote de evidência',
				intro:
					'Leva o mesmo que o relatório, mais os ficheiros selados, num só ficheiro cifrado.',
				roles: ANALYSIS,
				tour: [
					s(
						'73-pacote',
						't:Incluir os ficheiros',
						'Ligue «Incluir os ficheiros»',
						'O resto é igual ao relatório.',
						'click',
					),
					s(
						'73-pacote',
						't:O pacote sai cifrado',
						'O pacote sai cifrado',
						'O código que o abre aparece depois de escolher a pasta.',
					),
					s(
						'74-codigo-pacote',
						'e:output',
						'Escreva o código em papel',
						'Aparece uma só vez. Sem ele, ninguém abre o pacote.',
					),
					s(
						'74-codigo-pacote',
						'b:Já o escrevi',
						'Confirme',
						'O código desaparece do ecrã.',
						'click',
					),
					s(
						'75-pacote-guardado',
						't:SHA-256 do manifesto',
						'Copie o SHA-256 do manifesto',
						'Quem recebe compara-o com o que o verificador mostra.',
					),
				],
				body: [
					warn(
						'Entregue o código por outra via, e nunca junto com o ficheiro. **Exportar sem cifra** só se justifica se quem recebe não puder usar um código.',
					),
					p(
						'Uma pen em FAT32 só aceita ficheiros até 4 GB. Para pacotes maiores, use outro formato de disco.',
					),
				],
			},
			{
				id: 'verificar-pacote',
				title: 'Verificar um pacote recebido',
				intro:
					'Quem recebe não precisa do ForenSight. Usa o `forensight-verify`, na linha de comandos.',
				body: [
					h('O comando'),
					{
						kind: 'code',
						text: 'forensight-verify pacote-FS-2026-0001-73.fsp',
					},
					h('A resposta'),
					{
						kind: 'code',
						text: 'O PACOTE CONFERE: nada mudou desde que foi assinado.\n\nCaso: FS-2026-0001 (Viaturas Maputo)\nExportado com: ForenSight 0.1.0\nCifrado: sim\nFicheiros de evidência: 33\nImportações que ficaram de fora: 0\nSHA-256 do manifesto: fad9a0c6be13be52…',
					},
					ol(
						'O programa pede o código do pacote.',
						'Confirme que o SHA-256 do manifesto é igual ao que recebeu por outra via. Sem isso, não se sabe quem assinou.',
						'Para tirar os ficheiros, junte `--extrair` e o nome de uma pasta que ainda não exista.',
						'Para confirmar também um ponto de controlo, junte `--checkpoint` e o ficheiro dele.',
					),
					warn(
						'Se responder «REJEITADO», confirme primeiro o código. Se estiver certo, o pacote foi alterado: peça outro.',
					),
				],
			},
		],
	},
	{
		id: 'custodia',
		title: 'Custódia e fecho',
		cover: '80-custodia',
		topics: [
			{
				id: 'ler-custodia',
				title: 'Ler a cadeia de custódia',
				intro:
					'Cada ação que conta fica registada, por ordem, com a data e a pessoa.',
				roles: MEMBERS,
				tour: [
					s(
						'80-custodia',
						'c:Cadeia de custódia',
						'O estado',
						'«Sem alterações detetadas» vale para os eventos que lá estão.',
					),
					s(
						'80-custodia',
						'c:Eventos',
						'Os eventos',
						'Quem fez o quê, e quando. Nenhum se apaga nem se corrige.',
					),
					s(
						'80-custodia',
						'c:Pontos de controlo',
						'Os pontos de controlo',
						'Quantos eventos ainda não estão protegidos por um ponto guardado fora.',
					),
				],
				body: [
					warn(
						'Quem controlar o computador pode alterar a custódia sem deixar rasto, até haver um ponto de controlo guardado fora dele. As alterações só se detetam até ao último ponto guardado fora.',
					),
				],
			},
			{
				id: 'ponto-de-controlo',
				title: 'Guardar um ponto de controlo',
				intro:
					'É uma declaração assinada do estado da custódia. Só serve depois de sair do computador.',
				roles: REPORT,
				tour: [
					s(
						'80-custodia',
						'b:Guardar em ficheiro',
						'Guarde o mais recente',
						'O programa assina um ponto quando acaba uma importação, quando se exporta e quando se fecha o caso.',
						'click',
					),
					s(
						'81-declarar',
						'i:Onde ficou guardado',
						'Leve-o para fora e diga onde ficou',
						'Numa pen ou impresso, e com quem.',
						'type',
					),
					s(
						'81-declarar',
						'b:Declarar',
						'Declare',
						'A declaração também é um evento, por isso há sempre pelo menos um por ancorar.',
						'click',
					),
				],
				body: [
					p(
						'Faça-o pelo menos depois de cada importação e de cada exportação.',
					),
				],
			},
			{
				id: 'comparar-custodia',
				title: 'Confirmar que a custódia não mudou',
				intro:
					'Compara a custódia do caso com um ponto de controlo que esteve guardado fora.',
				roles: MEMBERS,
				tour: [
					s(
						'82-comparado',
						'b:Comparar com um ponto de controlo guardado',
						'Escolha o ficheiro',
						'O que guardou fora do computador.',
						'click',
					),
					s(
						'82-comparado',
						't:Confere:',
						'Leia a resposta',
						'«Confere»: a custódia é a mesma até ao evento 75.',
					),
				],
				body: [
					table(
						['Resposta', 'O que quer dizer'],
						['Confere', 'Nada mudou até ao evento indicado.'],
						[
							'Não confere: faltam os últimos',
							'A custódia perdeu eventos. Pode ter sido reposta uma cópia antiga.',
						],
						[
							'Não confere: não é a que foi assinada',
							'Foi alterada ou substituída.',
						],
					),
					warn('Se não conferir, pare o trabalho nesse caso e peça apoio.'),
				],
			},
			{
				id: 'fechar-caso',
				title: 'Fechar, reabrir e arquivar',
				intro:
					'Um caso fechado deixa de receber evidência, mas continua a poder ser consultado.',
				roles: MANAGER,
				tour: [
					s(
						'97-fechado',
						'k:context',
						'Caso fechado',
						'«Extrair e importar» sai do menu. Fecha-se em **Gerir caso**, no resumo.',
					),
					s(
						'98-reabrir',
						'i:Motivo',
						'Reabrir exige um motivo',
						'Fica na cadeia de custódia, à vista dos membros.',
						'type',
					),
					s(
						'98-reabrir',
						'b:Arquivar caso',
						'Arquivar',
						'Só depois de fechado. Um caso arquivado também se pode reabrir.',
						'click',
					),
				],
				body: [
					h('Antes de fechar'),
					{
						kind: 'check',
						id: 'fechar',
						items: [
							'Verifiquei a integridade de todo o caso.',
							'Revi os marcados e as notas.',
							'Exportei o relatório e entreguei o SHA-256 por outra via.',
							'Guardei um ponto de controlo fora do computador, e declarei onde.',
						],
					},
				],
			},
			{
				id: 'recuperar-caso',
				title: 'Recuperar um caso',
				intro:
					'Para um caso que já ninguém consegue abrir neste computador, ou que vem de um computador avariado. É preciso o papel do código de recuperação.',
				roles: MANAGER,
				tour: [
					s(
						'17b-lista-casos',
						'b:Procurar casos para recuperar',
						'Procure casos para recuperar',
						'Em «Casos».',
						'click',
					),
					s(
						'86-recuperar',
						't:Se o caso vem de outro computador',
						'Copie a pasta certa',
						'O ecrã diz em que pasta pôr o caso. Não copie mais nada.',
					),
				],
				body: [
					ol(
						'Se o caso vem de outro computador, feche a aplicação nos dois.',
						'Copie a pasta do caso, que está dentro de «cases», para dentro de «cases» no computador novo.',
						'Abra a aplicação e escolha **Casos** › **Procurar casos para recuperar**.',
						'Escolha o caso e o segundo membro, escreva o código do papel e a sua palavra-passe, e carregue em **Recuperar caso**.',
						'[[comparar-custodia|Compare a custódia]] com um ponto de controlo guardado fora dos dois computadores.',
					),
					warn(
						'Deixe de usar o caso no computador antigo. Duas cópias em uso ficam com custódias diferentes.',
					),
				],
			},
		],
	},
	{
		id: 'ajuda',
		title: 'Licença e ajuda',
		cover: '85-licenca',
		topics: [
			{
				id: 'licenca',
				title: 'Instalar a licença',
				intro:
					'Tudo funciona durante 30 dias, contados da primeira conta. Depois é precisa uma licença anual para criar casos, extrair e importar. O que já existe continua sempre a abrir, a analisar-se e a exportar-se.',
				roles: ['ADMIN', 'LAB_MANAGER'],
				tour: [
					s(
						'13-licenca',
						'e:output',
						'Copie o identificador',
						'Envie-o ao fornecedor. A licença só serve nesta instalação.',
					),
					s(
						'13-licenca',
						'b:Instalar licença…',
						'Escolha o ficheiro que recebeu',
						'Não é preciso Internet.',
						'click',
					),
					s(
						'85-licenca',
						't:Licença de Laboratório',
						'Licença instalada',
						'O programa avisa nos últimos 30 dias.',
					),
				],
				body: [p('Atrasar o relógio do computador não prolonga o prazo.')],
			},
			{
				id: 'problemas',
				title: 'Resolver problemas',
				intro: 'Escreva uma palavra do aviso que apareceu.',
				body: [
					{
						kind: 'find',
						label: 'Procurar um problema',
						rows: [
							[
								'«Não se encontrou nenhum iPhone, nem nenhum Android»',
								'Ligue a depuração USB. Troque por um cabo que passe dados. No Windows, instale o controlador USB do fabricante.',
							],
							[
								'«O telefone não autorizou este computador»',
								'Desbloqueie o telefone e aceite a pergunta no ecrã dele. Se ela não aparecer, solte e volte a ligar o cabo.',
							],
							[
								'«Outro programa está a usar o telefone»',
								'Feche o adb, o Android Studio ou o programa do fabricante.',
							],
							[
								'«Há mais do que um telefone ligado»',
								'Deixe só o que quer extrair.',
							],
							[
								'«Primeiro, outra pessoa tem de verificar a sua chave»',
								'Veja [[verificar-chave|como se verifica uma chave]].',
							],
							[
								'«Ainda não há uma chave de recuperação testada»',
								'Veja [[chave-recuperacao|como se gera e testa]].',
							],
							[
								'«Já há uma importação, uma verificação, uma análise ou uma exportação a correr»',
								'Espere que acabe. A barra de estado mostra o progresso.',
							],
							[
								'«A palavra-passe não é a deste backup»',
								'Use a que foi definida ao cifrar o backup. Pode não ser o código do telefone.',
							],
							[
								'«O disco está cheio»',
								'Liberte espaço e repita. O que já estava selado não se perde.',
							],
							[
								'«A aplicação já está aberta neste computador»',
								'Use a janela que já está aberta.',
							],
							[
								'«Cofre: programa alterado»',
								'Não use o computador para evidência até o programa ser reinstalado. Os casos não se perdem.',
							],
							[
								'«A cadeia de custódia foi alterada»',
								'Pare e peça apoio. Não apague nada.',
							],
							[
								'A pesquisa não encontra nada',
								'Limpe os filtros. Confirme que a base foi analisada e que os documentos foram lidos.',
							],
						],
					},
					warn(
						'Nunca apague a pasta de dados para resolver um problema. É lá que estão os casos.',
					),
				],
			},
			{
				id: 'limites',
				title: 'Limites desta versão',
				intro: 'O que a versão 0.1.0 ainda não faz, ou só faz em parte.',
				body: [
					ul(
						// "De um Android só se lê o utilizador principal.",
						'As MMS pedidas diretamente a um Android não se mostram como mensagens. As que estão numa base de dados importada mostram-se.',
						'O HEIC do iPhone não se mostra nem se compara.', //,
						// "Não há leitura de texto em imagens (OCR).",
						// "Procurar palavras muito comuns, ou de uma ou duas letras, demora mais em casos grandes.",
						// "A extração completa só foi provada com telefones simulados. A ligação a um Android também foi provada com um Galaxy A51. Faça um ensaio no laboratório antes de a usar num caso real.",
					),
				],
			},
			{
				id: 'glossario',
				title: 'Glossário',
				intro: 'As palavras que o programa usa com um sentido certo.',
				body: [
					{
						kind: 'find',
						label: 'Procurar uma palavra',
						rows: [
							[
								'Ancorar',
								'Guardar um ponto de controlo fora do computador e declarar onde.',
							],
							[
								'Anular',
								'Bloquear uma importação feita por engano, sem apagar nada.',
							],
							[
								'Aquisição ou extração',
								'Tirar dados diretamente de um telefone ligado.',
							],
							[
								'Cadeia de custódia',
								'O registo ordenado de quem fez o quê, e quando.',
							],
							[
								'Chave verificada',
								'Chave cujo código outra pessoa confirmou em pessoa.',
							],
							['Cofre', 'Onde ficam os ficheiros selados, cifrados.'],
							[
								'Importação',
								'Trazer ficheiros que já existem. O ecrã usa também esta palavra para as extrações.',
							],
							['Membro', 'Quem tem a chave de um caso e o consegue abrir.'],
							[
								'Ponto de controlo',
								'Declaração assinada do estado da custódia.',
							],
							[
								'Recuperado',
								'Registo encontrado em espaço que a base já não usa, ou numa versão antiga.',
							],
							[
								'Selar',
								'Tornar um ficheiro imutável, depois de confirmado o hash.',
							],
							[
								'SHA-256',
								'Um número calculado a partir do ficheiro. Se o ficheiro mudar, o número muda.',
							],
							[
								'UTC',
								'A hora de referência mundial. Em Moçambique são mais duas horas.',
							],
						],
					},
				],
			},
		],
	},
];

export const roleNames: Record<Role, string> = {
	OPERATOR: 'Operador',
	EXAMINER: 'Examinador',
	LAB_MANAGER: 'Responsável de laboratório',
	REVIEWER: 'Revisor',
	ADMIN: 'Administrador',
};

/** O que cada perfil pode fazer, como em `docs/07-SECURITY.md`. */
export const permissions: [string, Role[]][] = [
	['Criar contas, mudar perfis, repor e desativar', ['ADMIN']],
	['Instalar a licença', ['LAB_MANAGER', 'ADMIN']],
	['Gerar a chave de recuperação e recuperar casos', MANAGER],
	['Criar casos, extrair e importar', INTAKE],
	['Incluir e retirar membros; fechar, reabrir e arquivar', MANAGER],
	['Anular uma importação', MANAGER],
	['Consultar evidência, resultados e custódia', MEMBERS],
	['Verificar a integridade', MEMBERS],
	['Analisar, identificar, marcar e juntar listas de hashes', ANALYSIS],
	['Exportar o relatório; guardar pontos de controlo', REPORT],
	['Exportar o pacote de evidência', ANALYSIS],
];

/** Por onde cada perfil deve começar. */
export const startFor: Record<Role, string[]> = {
	ADMIN: ['primeira-conta', 'criar-contas', 'gerir-contas', 'licenca'],
	LAB_MANAGER: ['chave-recuperacao', 'criar-caso', 'membros', 'fechar-caso'],
	OPERATOR: [
		'preparar-telefone',
		'extrair-android',
		'extrair-iphone',
		'ponto-de-controlo',
	],
	EXAMINER: [
		'identificar',
		'analisar-telefone',
		'pesquisar',
		'exportar-relatorio',
	],
	REVIEWER: ['resumo', 'pesquisar', 'verificar-integridade', 'ler-custodia'],
};
