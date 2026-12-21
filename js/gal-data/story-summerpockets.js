/* Summer Pockets（种子首字母 N） */
(window.GalProtagonistData = window.GalProtagonistData || { stories: [] }).stories.push({
  id: 'summerpockets',
  seedKey: 'N',
  reveal: { title: '《Summer Pockets》', note: 'Key 于 2018 年发售的作品。这次把视角交给了原作里的三位“她”：夜里在泳池练习的女孩、拖着箱子来寻宝的旅客、总在路边打瞌睡的女孩。你以其中一人的眼睛，过暑假开头的一段日子。人物只用身份相称，剧情经过大幅删减与重新编写，与官方无关。' },
  traits: [
    { name: '有礼貌', desc: '见人先问好。' },
    { name: '怕寂寞', desc: '嘴上说喜欢一个人。' },
    { name: '做事认真', desc: '答应的事会做完。' },
    { name: '细心', desc: '能察觉没说出口的情绪。' }
  ],
  heroines: [
    {
      id: 'shiro',
      name: '安静的少女',
      intro: { setting: '七月末，一座漂在海上的小岛。渡船靠岸时，蝉鸣和海浪声一起涌了过来。', role: '你是岛上的女孩。' },
      events: [
        {
          id: 'sh1',
          time: '七月 · 渡船',
          kind: '日常',
          text: '渡船靠岸，一个提着行李的少年下了船，走过来向你问路。',
          choices: [
            {
              text: '简短地指了方向',
              note: '他道了谢，走出几步，又回头看了你一眼。',
              set: { greeted: true }
            },
            {
              text: '继续看天，装作没听见',
              note: '他站了一会儿，自己找到了路牌。'
            },
            {
              text: '多说一句，告诉他哪条路近',
              note: '他认真听完，朝你点了点头。',
              set: { greeted: true, opened: true }
            }
          ]
        },
        {
          id: 'sh2',
          time: '七月 · 夜里的泳池',
          kind: '日常',
          text: '晚上，你在学校泳池里练泳。白天问路的少年站在池边，说只是路过。',
          choices: [
            {
              text: '只说了一句：别靠太近',
              note: '他退后几步，在池边坐了下来。',
              set: { pool: true }
            },
            {
              text: '沉进水里，游到对岸',
              note: '浮上来时，他还在原地，手里拿着你的毛巾。',
              set: { pool: true, soft: true }
            },
            {
              text: '用岛上的方言，不客气地让他走开',
              note: '他没听懂，愣在原地。你不再理他，继续游。',
              set: { pool: true }
            }
          ]
        },
        {
          id: 'sh3',
          time: '七月 · 杂货店',
          kind: '日常',
          text: '第二天上午，你去岛上唯一的杂货店买冰。店里很凉快，风扇吱呀吱呀地转。',
          choices: [
            {
              text: '买完冰就走，一句多余的话也没有',
              note: '店门外的热气一下子涌上来。'
            },
            {
              text: '和店里的老人闲聊两句天气',
              note: '老人说今年的蝉比往年叫得早。',
              set: { chat: true }
            },
            {
              text: '帮他把门口的空箱搬到屋后',
              note: '他塞给你一颗糖，说算工钱。',
              set: { chat: true, help: true }
            }
          ]
        },
        {
          id: 'sh4',
          time: '七月 · 树荫下',
          kind: '日常',
          text: '午后，你路过乡间小路。树荫下，有个女孩靠着树睡着了，帽子滑到了一边。',
          choices: [
            {
              text: '放轻脚步走过去，没有叫醒她',
              note: '蝉鸣很响，她睡得很安稳。'
            },
            {
              text: '在旁边站了一会儿，确认她没事',
              note: '她翻了个身，嘴里嘟囔了一句梦话。',
              set: { care: true }
            },
            {
              text: '帮她把滑落的帽子盖好',
              note: '她迷迷糊糊睁开眼，看见你，脸一下红了。',
              set: { care: true, soft: true }
            }
          ]
        },
        {
          id: 'sh5',
          time: '七月 · 泳池边',
          kind: '日常',
          text: '傍晚练完泳，你一个人坐在池边擦头发。水面还在轻轻晃。',
          choices: [
            {
              text: '把泳镜擦干净，收进袋子里',
              note: '袋子拉链拉上时，发出很小的一声。',
              set: { tidy: true }
            },
            {
              text: '再下水游两圈，把今天的量补满',
              note: '游到最后一圈，手臂有点发酸。',
              set: { tidy: true }
            },
            {
              text: '坐着发一会儿呆，听远处的海浪',
              note: '岛上的夏夜来得很慢。',
              set: { quiet: true }
            }
          ]
        },
        {
          id: 'sh6',
          time: '七月 · 夏日祭',
          kind: '日常',
          text: '夏日祭的晚上，烟花还没升起。少年举着两串苹果糖，从人群里朝你走来。',
          choices: [
            {
              text: '接过其中一串',
              note: '他说：这一串是给你的。烟花升起时，你们都没说话。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你还不习惯让人靠这么近' }
            },
            {
              text: '别过脸，说这里太吵了',
              note: '他没走，站到你旁边，一起看完了第一朵烟花。',
              set: { stayed: true }
            },
            {
              text: '自己找了个角落，一个人看烟花',
              note: '人群的声音远了一些。烟花在头顶开了又散。'
            }
          ]
        }
      ],
      endings: [
        { id: 'sh_good', kind: '夏日的收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '泳池边的傍晚', text: '夏日祭之后，少年每天傍晚都来泳池边坐一会儿。\n你游到岸边，隔着水面和他说几句话。', epitaph: '你一直把人往外推，他一直没有走开。' },
        { id: 'sh_near', kind: '夏日的收束', when: function (s) { return s.flags.stayed; }, title: '还不算太近的距离', text: '祭典之后，他照旧来泳池边。你不再赶他，也没问他的事。\n暑假还长，有些话也许可以晚点再说。', epitaph: '池水很凉，岸边那个人很安静。' },
        { id: 'sh_care', kind: '夏日的收束', when: function (s) { return s.flags.care; }, title: '树荫下的帽子', text: '后来你又路过那片树荫。她醒着，朝你轻轻挥了挥手。', epitaph: '有些相识，只需要一顶滑落的帽子。' },
        { id: 'sh_open', kind: '夏日的收束', when: function (s) { return (s.flags.opened || s.flags.soft); }, title: '没说出口的那句话', text: '他常来泳池边，帮你递毛巾、捡泳镜。那句“别靠太近”，你后来也不说了。', epitaph: '话没有说开，人却已经留在岸边。' },
        { id: 'sh_plain', kind: '夏日的收束', when: function () { return true; }, title: '一个人的泳池', text: '暑假过了一半，夜里的泳池还是只有你一个人。', epitaph: '你本来就习惯一个人。' }
      ]
    },
    {
      id: 'aoi',
      name: '拖着箱子的少女',
      intro: { setting: '七月末，一座漂在海上的小岛。渡船靠岸时，蝉鸣和海浪声一起涌了过来。', role: '你是来岛上寻宝的旅客。' },
      events: [
        {
          id: 'ao1',
          time: '七月 · 码头',
          kind: '日常',
          text: '你拖着箱子下了船。轮子卡在石阶缝里，怎么也拽不动。',
          choices: [
            {
              text: '自己使劲往上抬',
              note: '箱子猛地一跳，差点把你带个跟头。',
              set: { landed: true }
            },
            {
              text: '蹲下来，把轮子从缝里抠出来',
              note: '抠出来时，手上沾了点灰。',
              set: { landed: true, careful: true }
            },
            {
              text: '朝旁边问路的少年招招手，请他帮忙抬一下',
              note: '他吓了一跳，还是过来帮了你一把。',
              set: { landed: true, greeted: true }
            }
          ]
        },
        {
          id: 'ao2',
          time: '七月 · 乡间小路',
          kind: '日常',
          text: '第二天，你一个人拖着箱子在乡间小路上找线索。地图上的记号歪歪扭扭，蝉鸣一阵接一阵。',
          choices: [
            {
              text: '对照地图，继续往前走',
              note: '走了很久，还是对不上那个弯。',
              set: { search: true }
            },
            {
              text: '在树荫边坐下，歇一会儿',
              note: '你也差点睡着。睁开眼时，帽子歪到了一边。',
              set: { search: true }
            },
            {
              text: '把地图翻过来，重新标一遍',
              note: '标完之后，路线看起来顺多了。',
              set: { search: true, careful: true }
            }
          ]
        },
        {
          id: 'ao3',
          time: '七月 · 海边',
          kind: '日常',
          text: '傍晚，你走到海边。地图上的记号，怎么也对不上眼前的景色。少年不知什么时候跟了上来。',
          choices: [
            {
              text: '拍拍胸口：明天继续，肯定能找到',
              note: '他回头看你，笑着说好。',
              set: { hope: true }
            },
            {
              text: '坐到堤上，脱了鞋晃脚',
              note: '海风把话吹得很轻。你一时也不着急了。',
              set: { soft: true }
            },
            {
              text: '问他，找到那个地方之后想做什么',
              note: '他说想亲眼看看。你说：那算我一个。',
              set: { hope: true, opened: true },
              lock: { need: function (s) { return !!s.flags.greeted; }, why: '你还不清楚他到底在找什么' }
            }
          ]
        },
        {
          id: 'ao4',
          time: '七月 · 码头',
          kind: '日常',
          text: '码头上，你被人撞了一下，箱子摔开，地图和旧笔记散了一地。风一下子吹起来。',
          choices: [
            {
              text: '手忙脚乱地捡，还笑着打趣自己',
              note: '路过的人帮忙按住了被风吹起的纸。',
              set: { spill: true }
            },
            {
              text: '把旧笔记先抱在怀里',
              note: '笔记比地图重要。你一件件捡回去。',
              set: { spill: true, careful: true }
            },
            {
              text: '蹲下来，一张张叠整齐再收',
              note: '叠好以后，箱子又能关上了。',
              set: { spill: true }
            }
          ]
        },
        {
          id: 'ao5',
          time: '七月 · 夏日祭',
          kind: '日常',
          text: '夏日祭上，你拖着箱子在摊子间穿梭，什么都想玩一遍。口袋里渐渐塞满了小玩意。',
          choices: [
            {
              text: '在捞金鱼摊前蹲了半天',
              note: '纸网破了两次，你还是捞到了一条。',
              set: { fest: true }
            },
            {
              text: '去苹果糖摊排队，买两串备着',
              note: '糖还没凉，你先咬了一口。',
              set: { fest: true, share: true }
            },
            {
              text: '把箱子停在一边，光顾着看烟花试放',
              note: '试放的那朵开得很矮，你还是鼓了掌。'
            }
          ]
        },
        {
          id: 'ao6',
          time: '七月 · 夏日祭后',
          kind: '日常',
          text: '夏日祭第二天，你在码头修箱子的轮子。少年拿来一张从旧箱子里找到的地图，请你帮忙认上面的记号。',
          choices: [
            {
              text: '丢下轮子，说现在就去',
              note: '他笑着收好地图：那就明天一早，码头见。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你们还没一起找够，你开不了这个口' }
            },
            {
              text: '说先把箱子修好',
              note: '他蹲下来陪你一起修，轮子很快又能转了。',
              set: { stayed: true }
            },
            {
              text: '把地图借走，自己先研究一晚',
              note: '他点点头：那明天再告诉我你的想法。'
            }
          ]
        }
      ],
      endings: [
        { id: 'ao_good', kind: '夏日的收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '还没开始的冒险', text: '第二天一早，你们在码头碰头。你拖着修好的箱子走在前面，他拿着地图跟在后面。', epitaph: '夏天还长，冒险才刚要开始。' },
        { id: 'ao_photo', kind: '夏日的收束', when: function (s) { return s.flags.stayed; }, title: '地图上的那个记号', text: '你们走到了地图上标着记号的海角。他举着那张旧地图，看了很久。\n你没催他，把箱子当凳子坐了下来。', epitaph: '找了一下午，找到的不只是一处记号。' },
        { id: 'ao_fest', kind: '夏日的收束', when: function (s) { return (s.flags.share || s.flags.fest); }, title: '口袋里的小玩意', text: '祭典上赢来的小玩意，你在回住处的路上又掏出来看了一遍。', epitaph: '有些宝藏，不一定写在地图上。' },
        { id: 'ao_late', kind: '夏日的收束', when: function (s) { return (s.flags.hope || s.flags.opened); }, title: '没能出发的明天', text: '你约了第二天继续找，却睡过了头。赶到码头时，他已经等了很久。\n你连声道歉，他摆摆手：反正暑假还长。', epitaph: '冒险偶尔迟到，好在夏天没有。' },
        { id: 'ao_plain', kind: '夏日的收束', when: function () { return true; }, title: '没找到的那个地方', text: '暑假过去了一半，地图上的标记还有很多没走。你一个人拖着箱子转了一天。', epitaph: '冒险计划写满了一整本，出发的日子还没定。' }
      ]
    },
    {
      id: 'tsumugi',
      name: '爱打瞌睡的少女',
      intro: { setting: '七月末，一座漂在海上的小岛。渡船靠岸时，蝉鸣和海浪声一起涌了过来。', role: '你是岛上的女孩。' },
      events: [
        {
          id: 'ts1',
          time: '七月 · 码头',
          kind: '日常',
          text: '你靠着码头的柱子打盹，迷糊中有人轻声问路。睁开眼，是一个提着行李的少年。',
          choices: [
            {
              text: '慌忙站直，替他指了方向',
              note: '他道了谢，又回头看了你一眼。',
              set: { greeted: true }
            },
            {
              text: '揉揉眼睛，小声说自己也听不太懂',
              note: '他反而笑了，说再去问问别人。'
            },
            {
              text: '多指一条近路，顺便提醒他坡有点陡',
              note: '他认真点头，把话记了下来。',
              set: { greeted: true, opened: true }
            }
          ]
        },
        {
          id: 'ts2',
          time: '七月 · 树荫下',
          kind: '日常',
          text: '午后，你在树荫下睡着了。醒来时，帽子滑在一边，路上没什么人。',
          choices: [
            {
              text: '捡起帽子，拍掉上面的叶子',
              note: '蝉鸣很响，你又打了个小小的哈欠。',
              set: { nap: true }
            },
            {
              text: '脸一下红了，把帽子按回头上',
              note: '幸好，好像没人看见。',
              set: { nap: true }
            },
            {
              text: '再靠着树坐一会儿，听完这段蝉鸣',
              note: '风吹过来，你清醒了一点。',
              set: { nap: true, soft: true }
            }
          ]
        },
        {
          id: 'ts3',
          time: '七月 · 小路',
          kind: '日常',
          text: '傍晚，你抱着一袋点心往回走。少年叫住你，问哪里能买到亲戚家缺的东西。',
          choices: [
            {
              text: '把点心分他一半',
              note: '他推辞了一下，还是收下了，说很好吃。',
              set: { shared: true }
            },
            {
              text: '指指前方：拐过弯还有一家',
              note: '他点点头：岛上的人真热心。'
            },
            {
              text: '问他，会不会觉得岛上无聊',
              note: '他说不会，还问你平时在哪里睡午觉。你脸又红了。',
              set: { shared: true, opened: true },
              lock: { need: function (s) { return !!s.flags.greeted; }, why: '你还不习惯主动开口问他' }
            }
          ]
        },
        {
          id: 'ts4',
          time: '七月 · 屋檐下',
          kind: '日常',
          text: '下午下起阵雨。你躲在屋檐下，困意又上来了。另一头，也有人跑来收伞躲雨。',
          choices: [
            {
              text: '往里挪了挪，给对方让出地方',
              note: '两个人一起听雨。',
              set: { rain: true }
            },
            {
              text: '把随身的点心递过去一份',
              note: '对方接过去，很小声地说了谢谢。',
              set: { rain: true, care: true }
            },
            {
              text: '拿出小本子，继续画没画完的岛',
              note: '雨停的时候，泳池那一块还是画得不像。'
            }
          ]
        },
        {
          id: 'ts5',
          time: '七月 · 夏日祭前',
          kind: '日常',
          text: '夏日祭快到了，你在零食铺帮忙准备祭典的点心。案板上全是刚做好的甜味。',
          choices: [
            {
              text: '把刚出锅的点心装进纸袋',
              note: '纸袋渗出一小块油，闻起来很香。',
              set: { cook: true }
            },
            {
              text: '给自己倒了杯凉茶，歇一口气',
              note: '茶很淡，刚好解腻。',
              set: { cook: true }
            },
            {
              text: '多做一份，打算晚上送给邻居',
              note: '份量比平时多了一点点。',
              set: { cook: true, care: true }
            }
          ]
        },
        {
          id: 'ts6',
          time: '七月 · 夏日祭',
          kind: '日常',
          text: '夏日祭晚上，你在苹果糖摊前排队，排着排着有点犯困。少年走过来，说替你排，让你先去坐一会儿。',
          choices: [
            {
              text: '摇摇头，说想和他一起排',
              note: '他愣了一下，笑着站到你身边。买到时，烟花正好升起。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你还不太敢让他替你做这种事' }
            },
            {
              text: '小声道谢，退到旁边等他',
              note: '他很快举着两串苹果糖回来，递给你一串。',
              set: { stayed: true }
            },
            {
              text: '把队伍让给他，自己去找地方坐',
              note: '石阶有点凉。烟花在远处开了。'
            }
          ]
        }
      ],
      endings: [
        { id: 'ts_good', kind: '夏日的收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '树荫下的午后', text: '夏日祭之后，你还是在路边打盹，只是醒来时，总能看见他坐在旁边。\n你小声道了歉，又忍不住笑了。', epitaph: '有人等你醒来，夏天就温柔了许多。' },
        { id: 'ts_summer', kind: '夏日的收束', when: function (s) { return s.flags.stayed; }, title: '还没结束的暑假', text: '他每天都会绕路经过那片树荫。暑假还没结束，你们约好一起去海边。', epitaph: '有人记住了你睡觉的地方。' },
        { id: 'ts_rain', kind: '夏日的收束', when: function (s) { return (s.flags.rain || s.flags.care); }, title: '屋檐下的雨', text: '阵雨过后，你和躲雨时遇见的人慢慢熟了起来。傍晚，她会来敲门，约你去泳池边坐坐。', epitaph: '两个不爱说话的人，也能坐成一个下午。' },
        { id: 'ts_thanks', kind: '夏日的收束', when: function (s) { return (s.flags.shared || s.flags.opened); }, title: '没说出口的谢谢', text: '他常来帮你拎东西、替你排队。你想好好道谢，话到嘴边总变成小声的“那个……”。\n他好像每次都听得懂。', epitaph: '谢谢还没说完整，他已经摆摆手走了。' },
        { id: 'ts_plain', kind: '夏日的收束', when: function () { return true; }, title: '空掉的树荫', text: '祭典过后，你还是常在那棵树下打盹，只是少年很少再从这条路经过。', epitaph: '夏天很长，有些人只路过一次。' }
      ]
    }
  ]
});
