/* UniCIVE Design System — gerado por scripts/build.mjs a partir de src/. Não edite à mão. */
import * as React from 'react';

export type IconName =
  | 'success' | 'danger' | 'warning' | 'info' | 'close' | 'check' | 'minus' | 'plus'
  | 'search' | 'download' | 'upload' | 'chevron-down' | 'chevron-right' | 'arrow-up'
  | 'arrow-down' | 'sort' | 'refresh' | 'edit' | 'trash' | 'external' | 'filter'
  | 'menu' | 'chevron-left' | 'panel-left' | 'grid' | 'checklist' | 'database' | 'users' | 'book' | 'clock' | 'log-out' | 'sliders' | 'sun' | 'moon'
  | 'home' | 'target' | 'bar-chart' | 'trophy' | 'medal' | 'heart-pulse' | 'lightbulb' | 'shield-check' | 'graduation-cap' | 'calendar-check' | 'flag' | 'bell' | 'user' | 'file' | 'lock' | 'trending-up' | 'hand-helping';

export type IconProps = {
  name: IconName;
  /** Lado em px. Padrão: 16. */
  size?: number;
  /** Nome acessível; só quando o ícone tem significado sozinho. */
  label?: string;
  className?: string;
};

export type ButtonProps = {
  /** Padrão: "primary". */
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost' | 'danger';
  /** lg 48px · md 40px · sm 32px. Padrão: "md". */
  size?: 'sm' | 'md' | 'lg';
  iconStart?: IconName | React.ReactNode;
  iconEnd?: IconName | React.ReactNode;
  /** Mostra spinner, marca aria-busy e bloqueia cliques. */
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  /** Renderiza como link. */
  href?: string;
  target?: string;
  type?: 'button' | 'submit' | 'reset';
  form?: string;
  /** Obrigatório quando o botão só tem ícone. */
  'aria-label'?: string;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  children?: React.ReactNode;
};

export type TextFieldProps = {
  label: string;
  hint?: string;
  /** Mensagem de erro; ativa o estado inválido. */
  error?: string;
  required?: boolean;
  /** Mostra "(opcional)" após o rótulo. */
  optional?: boolean;
  iconStart?: IconName | React.ReactNode;
  /** Vira área de texto. */
  multiline?: boolean;
  rows?: number;
  /** Mostra contador "n/max". */
  maxLength?: number;
  size?: 'sm' | 'md';
  id?: string;
  name?: string;
  type?: string;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur?: (e: React.FocusEvent) => void;
  className?: string;
};

export type SelectProps = {
  label: string;
  options: { value: string; label: string; disabled?: boolean }[];
  /** Cria a primeira opção vazia com este texto. */
  placeholder?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  size?: 'sm' | 'md';
  id?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  className?: string;
};

export type CheckboxProps = {
  label: React.ReactNode;
  description?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  /** Estado parcial para "selecionar todos". */
  indeterminate?: boolean;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  id?: string;
  name?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
};

export type BadgeProps = {
  /** Situação, com ícone. */
  status?: 'neutral' | 'success' | 'warning' | 'danger' | 'info';
  /** Nível de ensino, com a cor setorial. Tem prioridade sobre status. */
  sector?: 'graduacao' | 'pos' | 'extensao' | 'mestrado' | 'livres' | 'tecnicos' | 'aperfeicoamento';
  size?: 'sm' | 'md';
  className?: string;
  children?: React.ReactNode;
};

export type CardProps = {
  tone?: 'default' | 'brand' | 'accent' | 'soft';
  /** Rótulo em caixa-alta no topo. */
  eyebrow?: string;
  /** Número de destaque (indicadores). */
  value?: React.ReactNode;
  title?: string;
  titleAs?: 'h2' | 'h3' | 'h4';
  /** Botões no rodapé; ignorado quando o cartão é clicável. */
  actions?: React.ReactNode;
  /** Torna o cartão inteiro um link. */
  href?: string;
  /** Torna o cartão inteiro um botão. */
  onClick?: () => void;
  compact?: boolean;
  className?: string;
  children?: React.ReactNode;
};

export type AlertProps = {
  kind?: 'success' | 'danger' | 'warning' | 'info';
  title?: string;
  /** Um botão sm secondary abaixo da mensagem. */
  action?: React.ReactNode;
  /** Mostra o botão "Fechar aviso". */
  onClose?: () => void;
  className?: string;
  children?: React.ReactNode;
};

export type DataTableColumn<Row> = {
  key: string;
  header: string;
  /** Alinha à direita, dígitos tabulares e formato pt-BR. */
  numeric?: boolean;
  sortable?: boolean;
  width?: string | number;
  render?: (row: Row) => React.ReactNode;
};

export type DataTableSort = { key: string; dir: 'asc' | 'desc' };

export type DataTableProps<Row extends Record<string, any> = Record<string, any>> = {
  columns: DataTableColumn<Row>[];
  rows: Row[];
  /** Nome da tabela para leitores de tela. */
  caption?: string;
  /** Padrão: "id". */
  rowKey?: string;
  sort?: DataTableSort;
  onSortChange?: (sort: DataTableSort) => void;
  selectedKey?: string | number;
  /** Torna as linhas clicáveis e focáveis. */
  onRowClick?: (row: Row) => void;
  /** Mostra linhas de esqueleto. */
  loading?: boolean;
  /** Mensagem quando não há linhas. */
  empty?: string;
  density?: 'comfortable' | 'compact';
  /** Altura máxima com rolagem e cabeçalho fixo. */
  maxHeight?: string | number;
  className?: string;
};

export type TabsProps = {
  items: { id: string; label: string; count?: number }[];
  value: string;
  onChange?: (id: string) => void;
  /** Nome da lista de abas para leitores de tela. */
  label?: string;
  /** Liga cada aba ao painel `${idPrefix}-panel-${id}`. */
  idPrefix?: string;
  className?: string;
};

export type AppHeaderProps = {
  /** Logo versão sobre-escuro ou branco. */
  logoSrc?: string;
  homeHref?: string;
  title?: string;
  nav?: { id: string; label: string; href?: string; onClick?: (e: React.MouseEvent) => void }[];
  /** Id do item ativo. */
  current?: string;
  /** Mostra a foto (`photoSrc`) ou, sem ela, as iniciais à direita. */
  user?: { name: string; photoSrc?: string };
  className?: string;
  /** Ações à direita. */
  children?: React.ReactNode;
};

export type SidebarLink = {
  id: string;
  label: string;
  href?: string;
  /** Ícone do conjunto `Icon`. Itens de segundo nível podem ficar sem ícone. */
  icon?: IconName;
  /** Número em destaque (ex.: pendências). Some quando é 0. */
  count?: number;
  /** `danger`: fica vermelho ao passar o mouse ou focar (ex.: Sair). */
  tone?: 'danger';
  /** Sem `href`, o item vira um botão de ação (ex.: alternar tema, Sair). */
  onClick?: (e: React.MouseEvent) => void;
};

export type SidebarItem = SidebarLink & {
  /** Subitens (um nível). O item continua sendo um link; a seta abre e fecha a lista. */
  children?: SidebarLink[];
};

export type SidebarGroup = {
  id: string;
  /** Título do grupo, em caixa-alta. Some quando a barra está recolhida. */
  label?: string;
  items: SidebarItem[];
};

export type SidebarProps = {
  groups: SidebarGroup[];
  /** Id do item ou subitem da página aberta; recebe `aria-current="page"`. */
  current?: string;
  /** Logo completo (use `unicive-horizontal-sobre-escuro.svg`). */
  logoSrc?: string;
  /** Símbolo usado com a barra recolhida (use `unicive-simbolo-sobre-escuro.svg`). */
  logoCompactSrc?: string;
  homeHref?: string;
  /** Nome do app ao lado do logo. */
  title?: string;
  /** Barra recolhida, só com ícones (a partir de 960px). Controlado quando informado. */
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Gaveta aberta no celular (abaixo de 960px). */
  open?: boolean;
  /** Fecha a gaveta: Esc, clique no fundo, no botão de fechar ou em um link. */
  onClose?: () => void;
  /** Itens fixos no rodapé, acima do botão de recolher (ex.: Configurações). Mesmo formato dos itens dos grupos. */
  footerItems?: SidebarItem[];
  /** Conteúdo livre acima do botão de recolher. */
  footer?: React.ReactNode;
  /** Onde fica o botão de recolher: `footer` (padrão, item "Recolher menu" no rodapé) ou `header` (botão só de ícone no cabeçalho, ao lado do logo). */
  collapseButton?: 'footer' | 'header';
  /** Conta da pessoa no rodapé: avatar (foto ou iniciais), nome e papel. Com `href` vira link. */
  account?: { name: string; role?: string; photoSrc?: string; href?: string; current?: boolean };
  /** Itens logo abaixo da conta (ex.: Sair, com `tone: 'danger'`). */
  accountItems?: SidebarItem[];
  /** Nome da navegação para leitores de tela. Padrão: "Principal". */
  label?: string;
  className?: string;
};

export type TopbarProps = {
  /** Mostra o botão de menu abaixo de 960px; ligue-o à `open` da Sidebar. */
  onMenuClick?: () => void;
  menuOpen?: boolean;
  menuLabel?: string;
  title?: React.ReactNode;
  /** `name` vira iniciais (ou a foto, em `photoSrc`); `role` aparece como selo (some no celular). */
  user?: { name: string; role?: string; photoSrc?: string };
  /** Ações à direita, antes do usuário. */
  children?: React.ReactNode;
  className?: string;
};

export type AvatarProps = {
  /** Nome da pessoa: vira as iniciais e o nome acessível. */
  name: string;
  /** Foto; sem ela, mostra as iniciais. */
  src?: string;
  /** Lado em px. Padrão: 32. */
  size?: number;
  /** Use quando o nome já aparece em texto ao lado: o avatar fica escondido de leitores de tela. */
  decorative?: boolean;
  className?: string;
};

export type SectionHeaderProps = {
  title: React.ReactNode;
  /** Contador ao lado do título. */
  count?: number | string;
  /** Nível do título. Padrão: "h2". */
  as?: 'h2' | 'h3' | 'h4';
  id?: string;
  /** Ação à direita da linha (ex.: SearchTrigger). */
  children?: React.ReactNode;
  className?: string;
};

export type ChipProps = {
  /** Com `href` vira link; sem ele, botão. */
  href?: string;
  target?: string;
  onClick?: (e: React.MouseEvent) => void;
  iconStart?: IconName | React.ReactNode;
  /** Mostra o ícone de abrir em nova aba no fim. */
  external?: boolean;
  title?: string;
  children?: React.ReactNode;
  className?: string;
};

export type ModalProps = {
  open: boolean;
  /** Esc, clique no fundo e botão de fechar chamam esta função. */
  onClose: () => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Botões do rodapé (no máximo um `primary` ou `danger`). */
  footer?: React.ReactNode;
  /** sm 400px · md 520px · lg 720px. Padrão: "md". */
  size?: 'sm' | 'md' | 'lg';
  /** Use "alertdialog" em confirmações destrutivas. Padrão: "dialog". */
  role?: 'dialog' | 'alertdialog';
  closeLabel?: string;
  children?: React.ReactNode;
  className?: string;
};

export type CommandPaletteItem = {
  id: string;
  label: string;
  description?: string;
  icon?: IconName | React.ReactNode;
  /** Selo à direita (ex.: "Link"). */
  badge?: string;
  /** Endereço a abrir. Ignorado quando há `onSelect`. */
  href?: string;
  /** Abre `href` em nova aba. */
  external?: boolean;
  onSelect?: (item: CommandPaletteItem) => void;
};

export type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
  items: CommandPaletteItem[];
  /** Nome acessível e texto de exemplo do campo. Padrão: "Buscar". */
  label?: string;
  placeholder?: string;
  /** Texto quando nada é encontrado. Padrão: "Nada encontrado para “…”. Tente uma palavra mais curta." */
  emptyText?: string;
  /** `false` desliga o filtro interno (use quando a busca é feita fora, no servidor). */
  filter?: boolean;
  /** Chamada a cada mudança do texto (e com "" ao fechar). Use com `filter={false}` para buscar no servidor. */
  onQueryChange?: (term: string) => void;
  /** Sem resultados e `loading`, mostra `loadingText` em vez de "nada encontrado". */
  loading?: boolean;
  /** Padrão: "Buscando…". */
  loadingText?: string;
};

export type SearchTriggerProps = {
  onClick: () => void;
  /** Padrão: "Buscar". */
  label?: string;
  /** Tecla mostrada ao lado. Padrão: "/". Passe "" para esconder. O atalho em si é do app. */
  shortcut?: string;
  className?: string;
};

export type HeroProps = {
  /** Rótulo pequeno em caixa alta acima do título. */
  eyebrow?: string;
  /** Título em uma linha (o banner tem altura fixa); use frases curtas. */
  title: React.ReactNode;
  /** Símbolo do UniCIVE como marca d'água (`unicive-simbolo-branco.svg`). */
  markSrc?: string;
  /** Nível do título. Padrão: "h1". */
  as?: 'h1' | 'h2';
  /** Nome acessível da região. */
  label?: string;
  children?: React.ReactNode;
  className?: string;
};

export type ProgressBarProps = {
  /** Valor atual (limitado entre 0 e `max`). */
  value: number;
  /** Valor máximo. Padrão: 100. */
  max?: number;
  /** Rótulo visível e obrigatório. */
  label: string;
  /** Texto exibido e anunciado por leitores de tela (ex.: "4 de 6 casas"). Sem ele, mostra a porcentagem. */
  valueText?: string;
  /** sm 6px · md 10px. Padrão: "md". */
  size?: 'sm' | 'md';
  className?: string;
};

export type ToastProps = {
  open: boolean;
  /** Chamado ao fechar pelo botão ou ao fim de `duration`. */
  onClose: () => void;
  /** Padrão: "info". */
  kind?: 'success' | 'danger' | 'warning' | 'info';
  /** Título opcional em destaque antes da mensagem. */
  title?: string;
  /** Tempo em ms para fechar sozinho. Padrão: 4000. Passe 0 para não fechar sozinho. */
  duration?: number;
  /** Rótulo do botão de fechar. Padrão: "Fechar aviso". */
  closeLabel?: string;
  className?: string;
  children?: React.ReactNode;
};

type El = React.ReactElement;
export declare function Button(props: ButtonProps): El;
export declare function TextField(props: TextFieldProps): El;
export declare function Select(props: SelectProps): El;
export declare function Checkbox(props: CheckboxProps): El;
export declare function Badge(props: BadgeProps): El;
export declare function Card(props: CardProps): El;
export declare function Alert(props: AlertProps): El;
export declare function DataTable<Row extends Record<string, any> = Record<string, any>>(props: DataTableProps<Row>): El;
export declare function Tabs(props: TabsProps): El;
export declare function AppHeader(props: AppHeaderProps): El;
export declare function Sidebar(props: SidebarProps): El;
export declare function Topbar(props: TopbarProps): El;
export declare function Avatar(props: AvatarProps): El;
export declare function SectionHeader(props: SectionHeaderProps): El;
export declare function Chip(props: ChipProps): El;
export declare function Modal(props: ModalProps): El;
export declare function CommandPalette(props: CommandPaletteProps): El;
export declare function SearchTrigger(props: SearchTriggerProps): El;
export declare function Hero(props: HeroProps): El;
export declare function ProgressBar(props: ProgressBarProps): El;
export declare function Toast(props: ToastProps): El | null;
export declare function Icon(props: IconProps): El;
export declare const iconNames: IconName[];
declare const UniCIVE: {
  Button: typeof Button; TextField: typeof TextField; Select: typeof Select; Checkbox: typeof Checkbox;
  Badge: typeof Badge; Card: typeof Card; Alert: typeof Alert; DataTable: typeof DataTable; Tabs: typeof Tabs;
  AppHeader: typeof AppHeader; Sidebar: typeof Sidebar; Topbar: typeof Topbar; Avatar: typeof Avatar; SectionHeader: typeof SectionHeader;
  Chip: typeof Chip; Modal: typeof Modal; CommandPalette: typeof CommandPalette; SearchTrigger: typeof SearchTrigger; Hero: typeof Hero;
  ProgressBar: typeof ProgressBar; Toast: typeof Toast; Icon: typeof Icon; iconNames: IconName[];
};
export default UniCIVE;
