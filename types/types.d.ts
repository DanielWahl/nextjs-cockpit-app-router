declare global {
	interface Window {
		_paq: any[];
	}
}

export interface ButtonProps {
	onClick?: (event?: React.MouseEvent<HTMLButtonElement>) => void;
	addClass?: string;
	tooltip?: string;
	children?: React.ReactChild | React.ReactChild[];
}

export interface ComponentLink {
	_id: string;
	link: string;
	display: string;
}

export interface IThreeDomainesSliderItem {
	title: string;
	description: string;
	image: IPicture;
	style: "dark" | "light";
	link: string | any; //{ locale: string; route: string };
}

export interface ComponentSettings {
	class?: string;
	id?: string | number;
	style?: string;
	level?: string | [];
	text?: string | any;
	asset?: IPicture;
	link?: string | any;
	open?: boolean | string;
	title?: string;
	html?: string;
	content?: string | any;
	icon?: any;
	colWidth?: any;
	description?: string;
	name?: string;
	image?: IPicture | any;
	introtext?: string;
	ischild?: boolean;
	images?: IPicture[];
	backgroundColor?: string;
	animation?: "none" | "walkingSteps";
	paragraph?: string;
	spotifyId?: string[];
	item?: IThreeDomainesSliderItem[];
}

export interface IPageData {
	spotifyPodcasts?: TSpotifyPodcasts;
	instagramPosts?: TInstagramPosts;
	siteSettings?: IFooterInfo;
}

export interface IFooterInfo extends IDefaultCollection {
	facebookLink: string;
	footerText: string;
	instagramLink: string;
	youtubeLink?: string;
	linkedInLink?: string;
}

export interface ContentComponentData {
	columns?: [];
	components?: [];
	children?: [];
	component: string;
	settings: ComponentSettings;
	label?: string;
	id?: string;
	hidden?: boolean;
	data?: ComponentSettings;
	name: string;
	pageData?: IPageData;
	childrenData?: any;
	instagramPosts?: TInstagramPosts;
}

export interface ContentData {
	childrenData?: any;
	settings?: ComponentSettings;
}

export interface FieldData {
	alias: any;
	content: any;
	meta_description: any;
	meta_title: any;
	name: any;
	published: any;
	slider: any;
	subpages: any;
}

export interface PageData {
	entries: [];
	fields: FieldData;
}

export interface PageEntry {
	data?: any;
	seo?: {
		title?: string;
		keywords?: any;
		description: string;
	};
	slug?: string;
	title?: string;
	type?: string;
	_id?: string;
}

export interface PageProps {
	data?: any;
	page?: PageEntry | any;
	siteSettings?: IFooterInfo;
	slides?: any;
	isHome?: boolean;
	errorPage?: any;

	projects?: TProjects;
	project?: IProjectData;
	clientsAndFriends?: TClientsAndFriends;
}

export interface NormalProps {
	data?: any & {
		illustrations?:
			| "intro-illustrations"
			| "conseil-section-illustration"
			| "three-domaines-section-illustrations"
			| "reference-section-illustrations";
	};
	settings?: any;
	children?: any;
	childrenData?: any;
	instagramPosts?: TInstagramPosts;
}

export interface IDefaultCollection {
	_cby?: string;
	_created?: number;
	_id?: string;
	_mby?: string;
	_modified?: number;
	_state?: number;
	error?: string;
	message?: string;
}

export interface IProjectData extends IDefaultCollection {
	image: IPicture;
	clientName: string;
	projectName?: string;
	category?: TProjectCategory;
	subcategory?: TProjectSubCategory[];
	year?: string;
	pace?: number;
	vimeoId?: string;
	youtubeId?: string;
	showonfrontpage?: boolean;
	btsImages?: IPicture[];
	slug?: string;
	description?: string;
}

export type TProjects = IProjectData[];

export interface IPicture extends IDefaultCollection {
	colors?: string[];
	description?: string;
	folder?: string;
	height?: number;
	mime?: string;
	path?: string;
	size?: number;
	tags?: any[];
	title?: string;
	type?: string;
	width?: number;
}

export interface IInstagramPost {
	id: string;
	media_type: string;
	media_url: string;
	permalink: string;
	timestamp: string;
	caption: string;
	thumbnail_url?: string;
}

export type TInstagramPosts = IInstagramPost[];

export interface ISpotifyPodcast extends IDefaultCollection {
	spotifyId: string;
	timelength?: string | null;
	title: string | null;
}

export type TSpotifyPodcasts = ISpotifyPodcast[];

export interface IWelcomeModal extends IDefaultCollection {
	text: string;
}
