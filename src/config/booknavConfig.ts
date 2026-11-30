import type { BooknavGroup, BooknavPageConfig } from "../types/booknavConfig";

// 书签导航页面配置
export const booknavPageConfig: BooknavPageConfig = {
	// 页面标题，如果留空则使用 i18n 中的翻译
	title: "",

	// 页面描述文本，如果留空则使用 i18n 中的翻译
	description: "",

	// favicon 自动获取配置
	favicon: {
		// 书签未填写 icon 时，是否自动获取目标站点的 favicon 图标
		enabled: true,

		// favicon 接口地址，{domain} 为占位符，会被替换成目标站点域名
		// 更换接口只需保证地址里含有 {domain}，例如：
		//   https://a.favicon.im/{domain}
		//   https://favicon.im/{domain}
		api: "https://a.favicon.im/{domain}",
	},
};

// 书签导航配置
// 每个数组项是一个分类组，分类组内的 items 是该分类下的书签
export const booknavConfig: BooknavGroup[] = [
	{
		id: "resources",
		name: "资源站",
		icon: "material-symbols:auto-stories-outline-rounded",
		desc: "轻小说、动漫与影视资源",
		weight: 100,
		items: [
			{
				title: "哔哩轻小说（手机版）",
				url: "https://www.bilinovel.com/",
				desc: "手机端阅读的轻小说站",
				weight: 100,
			},
			{
				title: "哔哩轻小说（PC 版）",
				url: "https://www.linovelib.com/",
				desc: "桌面端阅读的轻小说站",
				weight: 99,
			},
			{
				title: "次元城动漫",
				url: "https://www.cycity.pro/",
				desc: "在线动漫观看站点",
				weight: 98,
			},
			{
				title: "枫の主题站",
				url: "https://winmoes.com/",
				desc: "Windows 萌化主题资源",
				weight: 97,
			},
			{
				title: "GBT 游戏资源站",
				url: "http://gbtgame.ysepan.com/",
				desc: "整合游戏资源网盘",
				weight: 96,
			},
			{
				title: "萌番影视资源站",
				url: "https://www.bilfun.cc/",
				desc: "番剧与影视资源",
				weight: 95,
			},
		],
	},
	{
		id: "game-store",
		name: "游戏正版渠道",
		icon: "material-symbols:storefront-outline-rounded",
		desc: "PC 游戏的正规购买入口",
		weight: 70,
		items: [
			{
				title: "Steam",
				url: "https://store.steampowered.com/",
				desc: "PC 游戏数字商店",
				icon: "fa7-brands:steam",
				weight: 100,
			},
			{
				title: "Epic Games",
				url: "https://www.epicgames.com/site/zh-CN/home",
				desc: "Epic 游戏商城与免费游戏",
				weight: 99,
			},
			{
				title: "杉果游戏",
				url: "https://www.sonkwo.cn/",
				desc: "国内正版游戏激活码平台",
				weight: 98,
			},
			{
				title: "我的世界（微软）官网",
				url: "https://www.minecraft.net/",
				desc: "《我的世界》官方购买与下载",
				weight: 97,
			},
			{
				title: "Chinaplay",
				url: "https://chinaplay.store/",
				desc: "正版游戏 Key 商城",
				weight: 96,
			},
			{
				title: "GOG",
				url: "https://www.gog.com/en/",
				desc: "无 DRM 的正版游戏商店",
				weight: 95,
			},
			{
				title: "Humble Bundle",
				url: "https://www.humblebundle.com/",
				desc: "游戏慈善捆绑包",
				weight: 94,
			},
			{
				title: "Steampy",
				url: "https://steampy.com/",
				desc: "Steam 游戏交易平台",
				weight: 93,
			},
			{
				title: "Xbox 官方网站",
				url: "https://www.xbox.com/zh-CN/",
				desc: "Xbox 主机与游戏服务",
				weight: 92,
			},
			{
				title: "XGP（港区）官网",
				url: "https://www.xbox.com/zh-HK/xbox-game-pass",
				desc: "Xbox Game Pass 订阅信息",
				weight: 91,
			},
		],
	},
	{
		id: "game-resource",
		name: "游戏资源",
		icon: "material-symbols:sports-esports-outline-rounded",
		desc: "联机小游戏与游戏资料站",
		weight: 60,
		items: [
			{
				title: "你画我猜",
				url: "https://gartic.io/",
				desc: "在线多人你画我猜",
				weight: 100,
			},
			{
				title: "桌游合集",
				url: "https://game.hullqin.cn/",
				desc: "网页端多人桌游合集",
				weight: 99,
			},
			{
				title: "P社&文明时代资源站",
				url: "https://www.aohplayers.com/",
				desc: "P 社与文明时代相关资源",
				weight: 98,
			},
			{
				title: "MC 百科",
				url: "https://www.mcmod.cn/",
				desc: "《我的世界》模组资料库",
				weight: 97,
			},
			{
				title: "苦力怕论坛",
				url: "https://klpbbs.com/",
				desc: "《我的世界》中文社区",
				weight: 96,
			},
		],
	},
	{
		id: "game-tools",
		name: "游戏工具",
		icon: "material-symbols:handyman-outline-rounded",
		desc: "模组、启动器与辅助工具",
		weight: 50,
		items: [
			{
				title: "瓦特工具箱（原 Steam++）",
				url: "https://steampp.net/",
				desc: "Steam 社区访问加速工具",
				weight: 100,
			},
			{
				title: "Fabric",
				url: "https://fabricmc.net/",
				desc: "轻量级 Minecraft 模组加载器",
				weight: 99,
			},
			{
				title: "Forge",
				url: "https://files.minecraftforge.net/net/minecraftforge/forge/",
				desc: "经典的 Minecraft 模组加载器",
				weight: 98,
			},
			{
				title: "CurseForge",
				url: "https://www.curseforge.com/",
				desc: "游戏模组与整合包平台",
				weight: 97,
			},
			{
				title: "风灵月影",
				url: "https://flingtrainer.com/",
				desc: "单机游戏修改器合集",
				weight: 96,
			},
			{
				title: "MC 存档转换",
				url: "https://chunker.app/",
				desc: "Minecraft 世界存档版本转换",
				weight: 95,
			},
			{
				title: "Nexus MODS",
				url: "https://www.nexusmods.com/",
				desc: "大型游戏模组社区",
				weight: 94,
			},
		],
	},
	{
		id: "tools",
		name: "实用工具",
		icon: "material-symbols:build-outline-rounded",
		desc: "查询、计算与在线小工具",
		weight: 90,
		items: [
			{
				title: "维基百科",
				url: "https://zh.wikipedia.org/",
				desc: "自由的多语言百科全书",
				weight: 100,
			},
			{
				title: "萌娘百科",
				url: "https://mzh.moegirl.org.cn/Mainpage#/flow",
				desc: "二次元向的百科站点",
				weight: 99,
			},
			{
				title: "THBwiki 东方百科",
				url: "https://thwiki.cc/",
				desc: "东方 Project 中文资料站",
				weight: 98,
			},
			{
				title: "菜鸟工具",
				url: "https://www.jyshare.com/",
				desc: "常用在线工具集合",
				weight: 97,
			},
			{
				title: "积分分步计算器",
				url: "https://mathdf.com/int/cn",
				desc: "展示求解步骤的积分计算器",
				weight: 96,
			},
			{
				title: "路过™ 免费图床",
				url: "https://imgchr.com/",
				desc: "免费图片外链托管",
				weight: 95,
			},
			{
				title: "文心一言",
				url: "https://yiyan.baidu.com/",
				desc: "百度出品的对话式 AI",
				weight: 94,
			},
			{
				title: "在线工具网",
				url: "https://tool.lu/",
				desc: "开发者常用在线工具集合",
				weight: 93,
			},
			{
				title: "在线数学解题工具",
				url: "https://jfc120.com/",
				desc: "数学题求解与解析",
				weight: 92,
			},
			{
				title: "ChatGPT",
				url: "https://chatgpt.com/",
				desc: "OpenAI 的对话式 AI",
				weight: 91,
			},
			{
				title: "SteamDB",
				url: "https://steamdb.info/",
				desc: "Steam 游戏数据与价格追踪",
				weight: 90,
			},
		],
	},
	{
		id: "study",
		name: "学习",
		icon: "material-symbols:school-outline-rounded",
		desc: "教程、文档与刷题平台",
		weight: 80,
		items: [
			{
				title: "菜鸟教程",
				url: "https://www.runoob.com",
				desc: "入门级编程教程",
				weight: 100,
			},
			{
				title: "MDN 开放平台",
				url: "https://developer.mozilla.org/zh-CN/",
				desc: "权威的 Web 技术文档",
				weight: 99,
			},
			{
				title: "牛客网",
				url: "https://www.nowcoder.com/",
				desc: "笔试面试题库与讨论",
				weight: 98,
			},
			{
				title: "W3School",
				url: "https://www.w3school.com.cn/",
				desc: "Web 技术基础教程",
				weight: 97,
			},
			{
				title: "AcWing",
				url: "https://www.acwing.com/",
				desc: "算法课程与在线评测",
				weight: 96,
			},
			{
				title: "GeoGebra",
				url: "https://www.geogebra.org/?lang=zh-CN",
				desc: "交互式数学可视化工具",
				weight: 95,
			},
			{
				title: "GitHub",
				url: "https://github.com/",
				desc: "代码托管与开源协作平台",
				icon: "fa7-brands:github",
				weight: 94,
			},
			{
				title: "LeetCode",
				url: "https://leetcode.cn/",
				desc: "算法刷题与面试准备",
				weight: 93,
			},
		],
	},
];
