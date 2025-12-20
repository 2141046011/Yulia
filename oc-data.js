// oc-data.js - OC详细数据
const ocDatabase = {
    1: {
        id: 1,
        name: "xxx",
        title: "介绍",
        description: "详细介绍",
        fullStory: `
            <h3>背景故事</h3>
            <p>例如吴俊sml</p>
            <p>在16岁sml</p>
            <p>现在，她在十二中恶心人</p>
            
            <h3>能力设定</h3>
            <ul>
                <li><strong>能力1 </strong>: 详细</li>
                <li><strong>2</strong>: 2</li>
                <li><strong>3</strong>: 3</li>
                <li><strong>4</strong>: 4</li>
            </ul>
            
            <h3>人际关系</h3>
            <ul>
                <li><strong>姐姐</strong>: xxx（家族现任族长）</li>
                <li><strong>导师</strong>: xxx</li>
                <li><strong>挚友</strong>: 3</li>
            </ul>
        `,
        // 下面让ai写了 你跟着改
        details: {
            age: "外表17岁（实际年龄102岁）",
            height: "162cm",
            birthday: "7月7日",
            race: "半精灵",
            birthplace: "月光森林",
            weapon: "月光法杖",
            likes: "星空、甜点、安静的夜晚",
            dislikes: "噪音、欺骗、破坏自然"
        },
        images: [
            "images/oc1-detail-1.jpg",
            "images/oc1-detail-2.jpg",
            "images/oc1-detail-3.jpg"
        ],
        tags: ["魔法", "精灵", "月光", "梦境"]
    },
    2: {
        id: 2,
        name: "赤炎 琉璃",
        title: "火焰剑士 / 家族守护者",
        description: "古老武士家族的继承者，性格直率热情，擅长火焰剑术。为了守护家族荣耀而不断磨练自己。",
        fullStory: `
            <h3>背景故事</h3>
            <p>赤炎家族是历史悠久的武士家族，代代守护着"炎之宝玉"。</p>
            <p>作为家族的长女，琉璃从小接受严格的剑术训练，立志成为最强的剑士。</p>
            <p>她的目标是超越父亲，让赤炎家族的名号响彻整个大陆。</p>
            
            <h3>能力设定</h3>
            <ul>
                <li><strong>炎之呼吸</strong>: 通过特殊呼吸法激发体内火焰能量</li>
                <li><strong>火焰剑术</strong>: 将火焰附着在剑上，大幅提升攻击力</li>
                <li><strong>炎爆斩</strong>: 必杀技，集中火焰能量进行强力一击</li>
                <li><strong>火焰护盾</strong>: 用火焰形成防御护盾</li>
            </ul>
            
            <h3>人际关系</h3>
            <ul>
                <li><strong>父亲</strong>: 赤炎 钢（家族族长）</li>
                <li><strong>妹妹</strong>: 赤炎 珊瑚（魔法天赋出众）</li>
                <li><strong>挚友</strong>: 星夜 铃音（从小一起长大的朋友）</li>
            </ul>
        `,
        details: {
            age: "18岁",
            height: "168cm",
            birthday: "8月15日",
            race: "人类",
            birthplace: "炎之谷",
            weapon: "炎刃·红莲",
            likes: "训练、辣食、挑战强者",
            dislikes: "懦弱、背叛、浪费时间"
        },
        images: [
            "images/oc2-detail-1.jpg",
            "images/oc2-detail-2.jpg",
            "images/oc2-detail-3.jpg"
        ],
        tags: ["剑士", "火焰", "武士", "热血"]
    }
    // 可以继续添加更多OC数据...
};