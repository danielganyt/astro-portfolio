/**
 * The 47 prefectures, keyed by JIS X 0401 code (the `id` property in
 * japan-prefectures.geo.json). `slug` is what content files and URL hashes use.
 */
export interface Prefecture {
	id: number;
	slug: string;
	name: string;
	nameJa: string;
	region: Region;
}

export const REGIONS = [
	'Hokkaido',
	'Tohoku',
	'Kanto',
	'Chubu',
	'Kansai',
	'Chugoku',
	'Shikoku',
	'Kyushu & Okinawa',
] as const;
export type Region = (typeof REGIONS)[number];

const p = (id: number, slug: string, name: string, nameJa: string, region: Region): Prefecture => ({
	id,
	slug,
	name,
	nameJa,
	region,
});

export const PREFECTURES: Prefecture[] = [
	p(1, 'hokkaido', 'Hokkaido', '北海道', 'Hokkaido'),
	p(2, 'aomori', 'Aomori', '青森', 'Tohoku'),
	p(3, 'iwate', 'Iwate', '岩手', 'Tohoku'),
	p(4, 'miyagi', 'Miyagi', '宮城', 'Tohoku'),
	p(5, 'akita', 'Akita', '秋田', 'Tohoku'),
	p(6, 'yamagata', 'Yamagata', '山形', 'Tohoku'),
	p(7, 'fukushima', 'Fukushima', '福島', 'Tohoku'),
	p(8, 'ibaraki', 'Ibaraki', '茨城', 'Kanto'),
	p(9, 'tochigi', 'Tochigi', '栃木', 'Kanto'),
	p(10, 'gunma', 'Gunma', '群馬', 'Kanto'),
	p(11, 'saitama', 'Saitama', '埼玉', 'Kanto'),
	p(12, 'chiba', 'Chiba', '千葉', 'Kanto'),
	p(13, 'tokyo', 'Tokyo', '東京', 'Kanto'),
	p(14, 'kanagawa', 'Kanagawa', '神奈川', 'Kanto'),
	p(15, 'niigata', 'Niigata', '新潟', 'Chubu'),
	p(16, 'toyama', 'Toyama', '富山', 'Chubu'),
	p(17, 'ishikawa', 'Ishikawa', '石川', 'Chubu'),
	p(18, 'fukui', 'Fukui', '福井', 'Chubu'),
	p(19, 'yamanashi', 'Yamanashi', '山梨', 'Chubu'),
	p(20, 'nagano', 'Nagano', '長野', 'Chubu'),
	p(21, 'gifu', 'Gifu', '岐阜', 'Chubu'),
	p(22, 'shizuoka', 'Shizuoka', '静岡', 'Chubu'),
	p(23, 'aichi', 'Aichi', '愛知', 'Chubu'),
	p(24, 'mie', 'Mie', '三重', 'Kansai'),
	p(25, 'shiga', 'Shiga', '滋賀', 'Kansai'),
	p(26, 'kyoto', 'Kyoto', '京都', 'Kansai'),
	p(27, 'osaka', 'Osaka', '大阪', 'Kansai'),
	p(28, 'hyogo', 'Hyogo', '兵庫', 'Kansai'),
	p(29, 'nara', 'Nara', '奈良', 'Kansai'),
	p(30, 'wakayama', 'Wakayama', '和歌山', 'Kansai'),
	p(31, 'tottori', 'Tottori', '鳥取', 'Chugoku'),
	p(32, 'shimane', 'Shimane', '島根', 'Chugoku'),
	p(33, 'okayama', 'Okayama', '岡山', 'Chugoku'),
	p(34, 'hiroshima', 'Hiroshima', '広島', 'Chugoku'),
	p(35, 'yamaguchi', 'Yamaguchi', '山口', 'Chugoku'),
	p(36, 'tokushima', 'Tokushima', '徳島', 'Shikoku'),
	p(37, 'kagawa', 'Kagawa', '香川', 'Shikoku'),
	p(38, 'ehime', 'Ehime', '愛媛', 'Shikoku'),
	p(39, 'kochi', 'Kochi', '高知', 'Shikoku'),
	p(40, 'fukuoka', 'Fukuoka', '福岡', 'Kyushu & Okinawa'),
	p(41, 'saga', 'Saga', '佐賀', 'Kyushu & Okinawa'),
	p(42, 'nagasaki', 'Nagasaki', '長崎', 'Kyushu & Okinawa'),
	p(43, 'kumamoto', 'Kumamoto', '熊本', 'Kyushu & Okinawa'),
	p(44, 'oita', 'Oita', '大分', 'Kyushu & Okinawa'),
	p(45, 'miyazaki', 'Miyazaki', '宮崎', 'Kyushu & Okinawa'),
	p(46, 'kagoshima', 'Kagoshima', '鹿児島', 'Kyushu & Okinawa'),
	p(47, 'okinawa', 'Okinawa', '沖縄', 'Kyushu & Okinawa'),
];

export const PREFECTURE_SLUGS = PREFECTURES.map((x) => x.slug) as [string, ...string[]];
export const prefectureBySlug = new Map(PREFECTURES.map((x) => [x.slug, x]));
export const prefectureById = new Map(PREFECTURES.map((x) => [x.id, x]));

/** "2024-07" → "Jul 2024" */
export const formatMonth = (ym: string) => {
	const [y, m] = ym.split('-').map(Number);
	return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString('en-GB', {
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC',
	});
};
