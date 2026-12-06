/*
	IP based Simplified Chinese adapter for static hosting.
	Manual QA overrides:
	- ?lang=zh-CN
	- ?lang=zh-Hant
*/

(function() {
	var cacheKey = 'rabbit-village-geo-v1';
	var cacheAge = 12 * 60 * 60 * 1000;
	var simplifiedCountries = {
		CN: true,
		MY: true,
		SG: true
	};
	var traditionalCountries = {
		HK: true,
		MO: true,
		TW: true
	};
	var appliedSimplified = false;
	var observed = false;
	var skipTags = {
		CODE: true,
		NOSCRIPT: true,
		PRE: true,
		SCRIPT: true,
		STYLE: true,
		TEXTAREA: true
	};
	var attrNames = [
		'alt',
		'aria-label',
		'data-subject',
		'placeholder',
		'title'
	];
	var phrasePairs = [
		['新三核動力兔子村', '新三核动力兔子村'],
		['兔子村國際機場', '兔子村国际机场'],
		['兔子村匯兌所', '兔子村汇兑所'],
		['兔子風險基金', '兔子风险基金'],
		['兔子村科學園區', '兔子村科学园区'],
		['兔子村專案管理', '兔子村项目管理'],
		['榮譽村長', '荣誉村长'],
		['關於新三核動力兔子村', '关于新三核动力兔子村'],
		['服務細項', '服务细项'],
		['服務入口', '服务入口'],
		['服務能力', '服务能力'],
		['服務分類', '服务分类'],
		['服務重點', '服务重点'],
		['服務內容', '服务内容'],
		['服務需求', '服务需求'],
		['服務架構', '服务架构'],
		['服務型社群', '服务型社群'],
		['登入兔子村', '登录兔子村'],
		['聯絡村部', '联系村部'],
		['聯絡方式', '联系方式'],
		['關於我們', '关于我们'],
		['村子介紹', '村子介绍'],
		['支援能力', '支持能力'],
		['網路金融', '网络金融'],
		['網路連線', '网络连接'],
		['網路服務', '网络服务'],
		['網路使用', '网络使用'],
		['連線服務', '连接服务'],
		['連線體驗', '连接体验'],
		['連線品質', '连接质量'],
		['連線需求', '连接需求'],
		['使用情境', '使用场景'],
		['使用流程', '使用流程'],
		['日常支援', '日常支持'],
		['匯兌協助', '汇兑协助'],
		['兌換協助', '兑换协助'],
		['兌換流程', '兑换流程'],
		['人民幣', '人民币'],
		['微信支付', '微信支付'],
		['數位資產', '数字资产'],
		['自動化交易', '自动化交易'],
		['自動化策略', '自动化策略'],
		['自動化流程', '自动化流程'],
		['自動交易', '自动交易'],
		['代操架構', '代操架构'],
		['策略參與', '策略参与'],
		['投資建議', '投资建议'],
		['收益承諾', '收益承诺'],
		['固定報酬', '固定报酬'],
		['市場風險', '市场风险'],
		['市場波動', '市场波动'],
		['流動性', '流动性'],
		['風險判斷', '风险判断'],
		['風險意識', '风险意识'],
		['風險說明', '风险说明'],
		['自身承受能力', '自身承受能力'],
		['科技資訊', '科技资讯'],
		['網路', '网络'],
		['資訊', '资讯'],
		['回覆', '回复'],
		['負責', '负责'],
		['成員', '成员'],
		['模組', '模块'],
		['評估', '评估'],
		['趨勢', '趋势'],
		['針對', '针对'],
		['表單', '表单'],
		['信箱', '邮箱'],
		['網站', '网站'],
		['送出', '提交'],
		['尖端技術', '前沿技术'],
		['技術資訊', '技术资讯'],
		['技術動態', '技术动态'],
		['應用案例', '应用案例'],
		['實際用途', '实际用途'],
		['工作流程', '工作流程'],
		['專案管理', '项目管理'],
		['專案', '项目'],
		['選擇', '选择'],
		['參與', '参与'],
		['轉化', '转化'],
		['維持', '维持'],
		['介紹', '介绍'],
		['需求整理', '需求整理'],
		['需求分類', '需求分类'],
		['需求紀錄', '需求记录'],
		['需求訊息', '需求信息'],
		['進度追蹤', '进度跟踪'],
		['回覆進度', '回复进度'],
		['後續協助', '后续协助'],
		['下一步安排', '下一步安排'],
		['可聯絡方式', '可联系方式'],
		['條件確認', '条件确认'],
		['注意事項', '注意事项'],
		['適用情境', '适用场景'],
		['適合需求', '适合需求'],
		['適合的使用場景', '适合的使用场景'],
		['工具資訊', '工具资讯'],
		['工具整合', '工具整合'],
		['流程管理', '流程管理'],
		['流程說明', '流程说明'],
		['需求確認', '需求确认'],
		['連線建議', '连接建议'],
		['使用提醒', '使用提醒'],
		['協助成員', '协助成员'],
		['協助使用者', '协助使用者'],
		['跨境支付', '跨境支付'],
		['交易結果', '交易结果'],
		['交易風險', '交易风险'],
		['交易策略', '交易策略'],
		['交易需求', '交易需求'],
		['交易與代操', '交易与代操'],
		['平台規則', '平台规则'],
		['平台狀態', '平台状态'],
		['平台可用性', '平台可用性'],
		['第三方到帳狀態', '第三方到账状态'],
		['所在地規範', '所在地规范'],
		['所在地網路環境', '所在地网络环境'],
		['設備設定', '设备设置'],
		['程式錯誤', '程序错误'],
		['過去表現', '过去表现'],
		['未來結果', '未来结果'],
		['資訊整理', '资讯整理'],
		['資訊合作', '资讯合作'],
		['資訊快速變化', '资讯快速变化'],
		['資訊不構成投資建議', '资讯不构成投资建议'],
		['可操作性', '可操作性'],
		['穩定', '稳定'],
		['便利', '便利'],
		['清楚', '清晰'],
		['複雜', '复杂'],
		['學習成本', '学习成本'],
		['軟體', '软件'],
		['郵件草稿', '邮件草稿'],
		['郵件軟體', '邮件软件'],
		['正在送出，請稍候。', '正在提交，请稍候。'],
		['送出中', '提交中'],
		['需求已送出，村幹部會依內容回覆下一步安排。', '需求已提交，村干部会依内容回复下一步安排。'],
		['送出失敗，請稍後再試，或直接寄信至 contact@example.com。', '提交失败，请稍后再试，或直接寄信至 contact@example.com。'],
		['請先補齊姓名、Email 與需求訊息。', '请先补齐姓名、Email 与需求信息。'],
		['表單內容已整理，但尚未設定村部收件信箱。請設定 data-recipient 後即可自動帶入收件人。', '表单内容已整理，但尚未设置村部收件邮箱。请设置 data-recipient 后即可自动带入收件人。'],
		['已開啟郵件草稿，請在郵件軟體中確認後送出。', '已开启邮件草稿，请在邮件软件中确认后提交。'],
		['此信由新三核動力兔子村網站表單產生。', '此邮件由新三核动力兔子村网站表单生成。'],
		['姓名：', '姓名：'],
		['Email：', 'Email：'],
		['需求訊息：', '需求信息：']
	];
	var charMap = {
		'個': '个',
		'們': '们',
		'會': '会',
		'與': '与',
		'為': '为',
		'來': '来',
		'於': '于',
		'這': '这',
		'讓': '让',
		'從': '从',
		'並': '并',
		'將': '将',
		'後': '后',
		'時': '时',
		'項': '项',
		'頁': '页',
		'內': '内',
		'類': '类',
		'該': '该',
		'處': '处',
		'實': '实',
		'際': '际',
		'國': '国',
		'際': '际',
		'機': '机',
		'場': '场',
		'網': '网',
		'絡': '络',
		'連': '连',
		'線': '线',
		'穩': '稳',
		'體': '体',
		'驗': '验',
		'質': '质',
		'協': '协',
		'幫': '帮',
		'匯': '汇',
		'兌': '兑',
		'幣': '币',
		'數': '数',
		'資': '资',
		'產': '产',
		'創': '创',
		'投': '投',
		'動': '动',
		'與': '与',
		'風': '风',
		'險': '险',
		'狀': '状',
		'態': '态',
		'術': '术',
		'應': '应',
		'營': '营',
		'運': '运',
		'專': '专',
		'案': '案',
		'錄': '录',
		'進': '进',
		'蹤': '踪',
		'聯': '联',
		'絡': '络',
		'關': '关',
		'於': '于',
		'細': '细',
		'顯': '显',
		'示': '示',
		'學': '学',
		'習': '习',
		'園': '园',
		'區': '区',
		'資訊': '资讯',
		'訊': '讯',
		'複': '复',
		'雜': '杂',
		'說': '说',
		'明': '明',
		'條': '条',
		'覽': '览',
		'適': '适',
		'擇': '择',
		'擔': '担',
		'譽': '誉',
		'長': '长',
		'藍': '蓝',
		'幹': '干',
		'務': '务',
		'塊': '块',
		'較': '较',
		'貫': '贯',
		'獻': '献',
		'錯': '错',
		'誤': '误',
		'軟': '软',
		'郵': '邮',
		'開': '开',
		'啟': '启',
		'齊': '齐',
		'設': '设',
		'帶': '带',
		'產': '产',
		'電': '电',
		'話': '话',
		'頁': '页',
		'首頁': '首页',
		'址': '址',
		'暫': '暂',
		'無': '无',
		'齊': '齐',
		'補': '补',
		'裡': '里',
		'丟': '丢',
		'備': '备',
		'價': '价',
		'優': '优',
		'則': '则',
		'卻': '却',
		'單': '单',
		'圍': '围',
		'尋': '寻',
		'導': '导',
		'屬': '属',
		'斷': '断',
		'構': '构',
		'檢': '检',
		'權': '权',
		'沒': '没',
		'況': '况',
		'溝': '沟',
		'環': '环',
		'節': '节',
		'範': '范',
		'緩': '缓',
		'致': '致',
		'虧': '亏',
		'裝': '装',
		'規': '规',
		'視': '视',
		'觀': '观',
		'該': '该',
		'誇': '夸',
		'誰': '谁',
		'諮': '咨',
		'費': '费',
		'銷': '销',
		'還': '还',
		'邊': '边',
		'隱': '隐',
		'雙': '双',
		'預': '预',
		'頻': '频',
		'驟': '骤'
		,
		'參': '参',
		'轉': '转',
		'榮': '荣',
		'選': '选',
		'維': '维',
		'紹': '绍',
		'結': '结',
		'經': '经',
		'續': '续',
		'認': '认',
		'請': '请',
		'證': '证',
		'議': '议',
		'過': '过',
		'題': '题',
		'責': '责',
		'諾': '诺',
		'號': '号',
		'輸': '输',
		'點': '点',
		'紀': '纪',
		'額': '额',
		'調': '调',
		'給': '给',
		'間': '间',
		'變': '变'
	};
	var charRegex = new RegExp(Object.keys(charMap).sort(function(a, b) {
		return b.length - a.length;
	}).join('|'), 'g');

	phrasePairs.sort(function(a, b) {
		return b[0].length - a[0].length;
	});

	function toSimplified(text) {
		if (!text)
			return text;

		var result = text;

		for (var i = 0; i < phrasePairs.length; i++)
			result = result.split(phrasePairs[i][0]).join(phrasePairs[i][1]);

		return result.replace(charRegex, function(match) {
			return charMap[match] || match;
		});
	}

	function shouldSkip(node) {
		for (var parent = node.parentNode; parent; parent = parent.parentNode)
			if (skipTags[parent.nodeName])
				return true;

		return false;
	}

	function convertTextNode(node) {
		if (!node || shouldSkip(node))
			return;

		var converted = toSimplified(node.nodeValue);

		if (converted !== node.nodeValue)
			node.nodeValue = converted;
	}

	function convertAttributes(element) {
		if (!element || element.nodeType !== 1)
			return;

		for (var i = 0; i < attrNames.length; i++) {
			var name = attrNames[i];

			if (!element.hasAttribute(name))
				continue;

			var value = element.getAttribute(name);
			var converted = toSimplified(value);

			if (converted !== value)
				element.setAttribute(name, converted);
		}
	}

	function convertTree(root) {
		if (!root)
			return;

		if (root.nodeType === 3) {
			convertTextNode(root);
			return;
		}

		if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11)
			return;

		if (root.nodeType === 1 && skipTags[root.nodeName])
			return;

		if (root.nodeType === 1)
			convertAttributes(root);

		var elements = root.querySelectorAll ? root.querySelectorAll('[' + attrNames.join('],[') + ']') : [];

		for (var i = 0; i < elements.length; i++)
			convertAttributes(elements[i]);

		var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
			acceptNode: function(node) {
				return shouldSkip(node) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
			}
		});
		var textNodes = [];
		var node;

		while ((node = walker.nextNode()))
			textNodes.push(node);

		for (var j = 0; j < textNodes.length; j++)
			convertTextNode(textNodes[j]);
	}

	function startObserver() {
		if (observed || !window.MutationObserver || !document.body)
			return;

		observed = true;

		new MutationObserver(function(mutations) {
			for (var i = 0; i < mutations.length; i++) {
				var mutation = mutations[i];

				if (mutation.type === 'characterData')
					convertTextNode(mutation.target);
				else if (mutation.type === 'attributes')
					convertAttributes(mutation.target);
				else {
					for (var j = 0; j < mutation.addedNodes.length; j++)
						convertTree(mutation.addedNodes[j]);
				}
			}
		}).observe(document.body, {
			attributeFilter: attrNames,
			attributes: true,
			characterData: true,
			childList: true,
			subtree: true
		});
	}

	function applySimplified() {
		if (appliedSimplified)
			return;

		appliedSimplified = true;
		document.documentElement.lang = 'zh-Hans';
		document.documentElement.setAttribute('data-locale', 'zh-CN');
		document.title = toSimplified(document.title);
		convertTree(document.body);
		startObserver();
	}

	function applyTraditional() {
		document.documentElement.lang = 'zh-Hant';
		document.documentElement.setAttribute('data-locale', 'zh-Hant');
	}

	function getQueryLang() {
		try {
			return new URLSearchParams(window.location.search).get('lang');
		}
		catch (error) {
			return null;
		}
	}

	function browserWantsSimplified() {
		var languages = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];

		for (var i = 0; i < languages.length; i++) {
			var lang = String(languages[i]).toLowerCase();

			if (lang.indexOf('zh-cn') === 0 || lang.indexOf('zh-hans') === 0 || lang.indexOf('zh-sg') === 0 || lang.indexOf('zh-my') === 0)
				return true;
		}

		return false;
	}

	function readCache() {
		try {
			var cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');

			if (cached && cached.country && Date.now() - cached.time < cacheAge)
				return cached.country;
		}
		catch (error) {
		}

		return null;
	}

	function writeCache(country) {
		try {
			localStorage.setItem(cacheKey, JSON.stringify({
				country: country,
				time: Date.now()
			}));
		}
		catch (error) {
		}
	}

	function fetchWithTimeout(url) {
		if (!window.fetch)
			return Promise.reject(new Error('fetch unavailable'));

		var controller = window.AbortController ? new AbortController() : null;
		var timer = window.setTimeout(function() {
			if (controller)
				controller.abort();
		}, 1800);

		return fetch(url, {
			cache: 'no-store',
			signal: controller ? controller.signal : undefined
		}).then(function(response) {
			window.clearTimeout(timer);

			if (!response.ok)
				throw new Error('geo lookup failed');

			return response.json();
		});
	}

	function detectCountry() {
		var cached = readCache();

		if (cached)
			return Promise.resolve(cached);

		var endpoints = [
			{
				url: 'https://ipapi.co/json/',
				parse: function(data) {
					return data && data.country_code;
				}
			},
			{
				url: 'https://ipwho.is/',
				parse: function(data) {
					return data && data.country_code;
				}
			}
		];

		function next(index) {
			if (index >= endpoints.length)
				return Promise.resolve(null);

			return fetchWithTimeout(endpoints[index].url)
				.then(function(data) {
					var country = endpoints[index].parse(data);

					if (!country)
						return next(index + 1);

					country = String(country).toUpperCase();
					writeCache(country);
					return country;
				})
				.catch(function() {
					return next(index + 1);
				});
		}

		return next(0);
	}

	function chooseLocale(country) {
		if (country && traditionalCountries[country])
			return 'zh-Hant';

		if (country && simplifiedCountries[country])
			return 'zh-CN';

		return browserWantsSimplified() ? 'zh-CN' : 'zh-Hant';
	}

	function applyLocale(locale) {
		if (locale === 'zh-CN' || locale === 'zh-Hans')
			applySimplified();
		else
			applyTraditional();
	}

	function init() {
		var queryLang = getQueryLang();

		if (queryLang) {
			applyLocale(queryLang);
			return;
		}

		detectCountry().then(function(country) {
			applyLocale(chooseLocale(country));
		});
	}

	window.RabbitLocale = {
		isSimplified: function() {
			return appliedSimplified;
		},
		toSimplified: toSimplified
	};

	if (document.readyState === 'loading')
		document.addEventListener('DOMContentLoaded', init);
	else
		init();
})();
