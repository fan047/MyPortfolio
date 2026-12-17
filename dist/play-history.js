// Each game belongs to one genre. Series are single entries with combined hours.
const playHistory = [
  { code: 'ARPG', zh: '动作角色扮演', en: 'Action RPG', color: 'mint',
    icon: 'M17 2h5v6h-2v2h-2v2h-2v2h-3v2h2v3h-3v-2H9v2H7v3H2v-5h3v-2h2v-3H5V9h3v2h2V8h2V6h2V4h3zM18 5h-2v2h-2v2h2V7h2z',
    games: [
      { zh: "原神", en: "Genshin Impact", hours: 200, plus: true },
      { zh: "鸣潮", en: "Wuthering Waves", hours: 150, plus: true },
      { zh: "黑神话：悟空", en: "Black Myth: Wukong", hours: 62.4,
        noteZh: "魂系 ARPG，后期感觉明显有点赶工，但整体还是很棒的，特别是杨戬战，做得很好。",
        noteEn: "A Soulslike action RPG. The late game felt pretty rushed to me, but I still loved it overall. The fight with Erlang Shen was a real highlight." },
      { zh: "明日方舟：终末地", en: "Arknights: Endfield", hours: 50, plus: true,
        noteZh: "第一次体验工厂玩法，虽然复杂，但是很有趣。不过后期就跟不上了，只能用别人的蓝图。",
        noteEn: "My first taste of factory building. Complicated, but a lot of fun. By the late game I was in over my head and had to borrow other people’s blueprints." },
      { zh: "艾尔登法环", en: "Elden Ring", hours: 50, plus: true,
        noteZh: "魂系开放世界 RPG，我的第一款魂游。从那以后，玩什么游戏进房间都得先看角落和天花板。",
        noteEn: "An open-world RPG and my first Souls game. Ever since, whenever I walk into a room in any game, I check the corners and the ceiling first." },
      { zh: "神之天平", en: "ASTLIBRA Revision", hours: 34.5,
        noteZh: "独游制作人都该玩一玩的作品。很佩服作者在目标驱动上的设计，能让我一遍遍跑同样的地图还不觉得腻。",
        noteEn: "Every indie dev should give this one a go. I’m impressed by how the developer kept giving me reasons to revisit the same maps without ever getting bored." },
      { zh: "剑星", en: "Stellar Blade", hours: 23.2 }
    ] },
  { code: 'JRPG', zh: '日式角色扮演', en: 'Japanese RPG', color: 'gold',
    icon: 'M10 1h4v3h3v4h3v8h-3v4h-3v3h-4v-3H7v-4H4V8h3V4h3zM10 6v4H8v4h3v-3h2V6z',
    games: [
      { zh: "异度之刃三部曲", en: "Xenoblade Chronicles Trilogy", hours: 200, plus: true,
        noteZh: "最喜欢 2 代，玩法很有特色，需要花时间上手。",
        noteEn: "2 is my favorite. It plays like nothing else, though it takes a while to get the hang of it." },
      { zh: "八方旅人系列", en: "Octopath Traveler series", hours: 100, plus: true,
        noteZh: "剧情一般，这个像素风我挺喜欢，前期偷渡能拿到很强的道具。",
        noteEn: "The story’s just okay, but I really like the pixel art. Sneak into high-level areas early and you can grab some seriously good gear." },
      { zh: "女神异闻录5 皇家版", en: "Persona 5 Royal", hours: 63.3,
        noteZh: "我的第一部 JRPG，M 站 94 分名不虚传，Atlus 这套 COOP 系统做得真的好。",
        noteEn: "My first JRPG. It earned every bit of that 94 on Metacritic. Atlus really nailed the Confidant system." },
      { zh: "暗喻幻想：ReFantazio", en: "Metaphor: ReFantazio", hours: 54.4,
        noteZh: "再次验证了 COOP 系统的伟大，虽然整体质感比较落后了，但是 UI 还是业界领先。",
        noteEn: "Once again, I’m sold on Atlus’s whole bond system. The game looks a bit dated overall, but the UI is still among the best in the business." },
      { zh: "勇者斗恶龙 XI S", en: "Dragon Quest XI S", hours: 44.1,
        noteZh: "标准 JRPG，后期一个图能用 3 遍，快跑吐了，但是还是很好玩。",
        noteEn: "Classic JRPG. By the third trip through the same map late in the game, I was sick of all the running. Still had a blast." },
      { zh: "真·女神转生 V Vengeance", en: "Shin Megami Tensei V: Vengeance", hours: 42.9,
        noteZh: "高难回合制，弱剧情，合新仲魔很爽。",
        noteEn: "Tough turn-based battles, weak story. Fusing new demons feels so good." },
      { zh: "空之轨迹 the 1st", en: "Trails in the Sky 1st Chapter", hours: 31.7,
        noteZh: "轨迹系列的开始，也是轨言轨语的开始（）",
        noteEn: "Where the Trails series began, and where everyone started speaking fluent Trails (lol)." }
    ] },
  { code: 'SIM', zh: '模拟经营', en: 'Simulation', color: 'leaf',
    icon: 'M2 4h7v2h2v2h2V5h3V3h6v6h-2v2h-6v7h4v3H6v-3h5v-5H6v-2H4V9H2z',
    games: [
      { zh: "星露谷物语", en: "Stardew Valley", hours: 184.4,
        noteZh: "让我着魔的一部作品。感觉作者在目标驱动这块做得真的好，原版通关后又打了一堆 Mod，就为了能再玩久一点。",
        noteEn: "I was hooked. The developer has a real knack for giving me one more thing to work toward. Once I’d finished the vanilla game, I installed a ton of mods just to keep playing." },
      { zh: "放松时光：与你共享 Lo-Fi 故事", en: "Chill with You: Lo-Fi Story", hours: 92.8 },
      { zh: "欧洲卡车模拟2", en: "Euro Truck Simulator 2", hours: 16 },
      { zh: "梦幻魔法公主", en: "Magical Princess", hours: 10.7 }
    ] },
  { code: 'RPG', zh: '角色扮演', en: 'Role-playing', color: 'violet',
    icon: 'M2 3h20v13h-3v3h-4v3H9v-3H5v-3H2zM6 7v7h3v3h3V7z',
    games: [
      { zh: "崩坏：星穹铁道", en: "Honkai: Star Rail", hours: 200, plus: true },
      { zh: "光与影：33号远征队", en: "Clair Obscur: Expedition 33", hours: 40, plus: true,
        noteZh: "法兰西的 JRPG。战斗里加了即时操作，意外地不错。剧情更是跳出了传统 JRPG 的叙事框架，很大胆，很有想法。",
        noteEn: "A French JRPG. The real-time inputs in combat worked surprisingly well. What really got me was how far the story strayed from the usual JRPG formula. Bold and inventive." },
      { zh: "三角符文", en: "DELTARUNE", hours: 17.9 },
      { zh: "边狱巴士公司", en: "Limbus Company", hours: 13.6 }
    ] },
  { code: 'TD', zh: '塔防', en: 'Tower defense', color: 'coral',
    icon: 'M4 3h4v4h2V3h4v4h2V3h4v8h-2v8h2v3H4v-3h2v-8H4zM10 13v6h4v-6z',
    games: [
      { zh: "明日方舟", en: "Arknights", hours: 200, plus: true },
      { zh: "植物大战僵尸", en: "Plants vs. Zombies", hours: 12.1,
        noteZh: "伟大无需多言，我的电子游戏启蒙作。",
        noteEn: "Its greatness speaks for itself. This is the game that got me into gaming." }
    ] },
  { code: 'AAVG', zh: '动作冒险', en: 'Action adventure', color: 'sky',
    icon: 'M8 2h8v2h4v4h2v8h-2v4h-4v2H8v-2H4v-4H2V8h2V4h4zM17 7h-4v2H9v4H7v4h4v-2h4v-4h2z',
    games: [
      { zh: "塞尔达传说系列", en: "The Legend of Zelda series", hours: 60, plus: true,
        noteZh: "天才般的设计，领先业界的创意。",
        noteEn: "Genius design, with ideas years ahead of the industry." },
      { zh: "荒野大镖客：救赎2", en: "Red Dead Redemption 2", hours: 56.9,
        noteZh: "完全沉浸式的开放世界体验，R 星对细节的把控真的强。",
        noteEn: "I got completely lost in this open world. Rockstar’s attention to detail is unreal." },
      { zh: "侠盗猎车手 V", en: "Grand Theft Auto V", hours: 52.1 },
      { zh: "双影奇境", en: "Split Fiction", hours: 14.8 },
      { zh: "双人成行", en: "It Takes Two", hours: 9.7,
        noteZh: "双人游戏的巅峰之作。",
        noteEn: "Two-player games don’t get any better than this." },
      { zh: "古墓丽影：崛起", en: "Rise of the Tomb Raider", hours: 9.6 }
    ] },
  { code: 'SBG', zh: '沙盒建造', en: 'Sandbox', color: 'gold',
    icon: 'M9 2h6v2h5v2h2v12h-4v2h-4v2h-4v-2H6v-2H2V6h2V4h5zM5 8v2h4v2h2v7h2v-7h2v-2h4V8h-5v2h-4V8z',
    games: [
      { zh: "我的世界", en: "Minecraft", hours: 100, plus: true },
      { zh: "泰拉瑞亚", en: "Terraria", hours: 97.6,
        noteZh: "目标驱动。打 Boss 为了拿更好的装备，拿更好的装备为了打 Boss。",
        noteEn: "The goal is simple. Beat bosses to get better gear. Get better gear to beat bosses." }
    ] },
  { code: 'AVG', zh: '冒险解谜', en: 'Adventure', color: 'sky',
    icon: 'M5 2h9v2h3v3h2v7h-3v2h3v2h3v4h-4v-2h-2v-2h-3v-2H5v-2H2V5h3zM7 5v2H5v5h3v1h5v-2h2V7h-2V5z',
    games: [
      { zh: "弹丸论破系列", en: "Danganronpa series", hours: 88.7 },
      { zh: "超侦探事件簿 雾雨谜宫 Plus", en: "Master Detective Archives: RAIN CODE Plus", hours: 22.9 },
      { zh: "魔法少女的魔女审判", en: "Magical Girl Witch Trials", hours: 17.8 }
    ] },
  { code: 'ACT', zh: '动作', en: 'Action', color: 'coral',
    icon: 'M12 1h8l-6 9h7L6 24l4-10H3z',
    games: [
      { zh: "死亡细胞", en: "Dead Cells", hours: 25.5 },
      { zh: "精灵与萤火意志", en: "Ori and the Will of the Wisps", hours: 16.8 },
      { zh: "武士 零", en: "Katana ZERO", hours: 10.6 },
      { zh: "苍翼：混沌效应", en: "BlazBlue Entropy Effect", hours: 10.4 },
      { zh: "鬼泣5", en: "Devil May Cry 5", hours: 9.6 },
      { zh: "完美音浪", en: "Hi-Fi RUSH", hours: 9.5 }
    ] },
  { code: 'SURV', zh: '生存', en: 'Survival', color: 'leaf',
    icon: 'M10 1h4v4h3v3h2v2h-3v2h3v3h3v3h-8v5h-4v-5H2v-3h3v-3h3v-2H5V8h2V5h3z',
    games: [
      { zh: "饥荒联机版", en: "Don’t Starve Together", hours: 55.6 },
      { zh: "森林", en: "The Forest", hours: 12.2 }
    ] },
  { code: 'VN', zh: '视觉小说', en: 'Visual novel', color: 'violet',
    icon: 'M1 4h8v2h6V4h8v15h-8v2H9v-2H1zM4 7v9h6V8H8V7zM14 8v8h6V7h-4v1z',
    games: [
      { zh: "人狼村之谜", en: "Raging Loop", hours: 18.1 },
      { zh: "魔法使之夜", en: "Witch on the Holy Night", hours: 16.5 }
    ] },
  { code: 'TBG', zh: '棋牌', en: 'Tabletop', color: 'mint',
    icon: 'M3 3h18v18H3zM6 6v3h3V6zM15 6v3h3V6zM10 10v4h4v-4zM6 15v3h3v-3zM15 15v3h3v-3z',
    games: [
      { zh: "雀魂麻将", en: "Mahjong Soul", hours: 49.3 }
    ] },
  { code: 'MUG', zh: '音乐节奏', en: 'Rhythm', color: 'coral',
    icon: 'M7 4h6V2h8v16h-2v2h-5v-2h-1v-4h5V8h-8v12H8v2H3v-2H2v-4h5z',
    games: [
      { zh: "喵斯快跑", en: "Muse Dash", hours: 47.6 }
    ] },
  { code: 'TPS', zh: '第三人称射击', en: 'Third-person shooter', color: 'sky',
    icon: 'M10 1h4v4h5v5h4v4h-4v5h-5v4h-4v-4H5v-5H1v-4h4V5h5zM8 8v8h8V8zM11 11h2v2h-2z',
    games: [
      { zh: "堡垒之夜", en: "Fortnite", hours: 20, plus: true },
      { zh: "生化危机4 重制版", en: "Resident Evil 4 (Remake)", hours: 18.8 }
    ] }
];
