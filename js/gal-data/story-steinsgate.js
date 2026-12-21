/* S;G */
(window.GalProtagonistData = window.GalProtagonistData || { stories: [] }).stories.push({
  id: 'steinsgate',
  seedKey: 'C',
  reveal: { title: '《Steins;Gate》', note: '5pb. 与 Nitroplus 于 2009 年发售的作品。这次把视角交给了原作里的两位“她”。人物只用身份相称，剧情经过大幅删减与重新编写，与官方无关。' },
  traits: [
    { name: '有礼貌', desc: '' },
    { name: '嘴硬', desc: '' },
    { name: '认真', desc: '' },
    { name: '细心', desc: '' }
  ],
  heroines: [
    {
      id: 'cristina',
      name: '口气很冲的女生',
      intro: { setting: '八月，东京秋叶原。电器街的招牌一直亮到深夜。', role: '你是刚回国的研究员。' },
      events: [
        {
          id: 'cr1',
          time: '八月 · 广播会馆的讲座',
          kind: '日常',
          text: '你刚在广播会馆讲完时间旅行，散场时被一个自称疯狂科学家的怪人拦住，说你的观点站不住脚。',
          choices: [
            {
              text: '翻开讲稿，跟他一条条争',
              note: '他争到一半卡住了，然后笑了：你这人有点意思。',
              set: { greeted: true }
            },
            {
              text: '抱紧讲稿，绕开他走掉',
              note: '他在身后喊了一句，被走廊的回声吞掉了。'
            },
            {
              text: '把讲稿拍在他胸口：那你来讲',
              note: '他愣住了。你已经走远了。',
              set: { greeted: true, opened: true }
            }
          ]
        },
        {
          id: 'cr2',
          time: '八月 · 广播会馆前',
          kind: '日常',
          text: '傍晚，那个怪人从广播会馆冲出来，脸色发白，说刚才里面有个人倒下了。周围人都当他发神经。',
          choices: [
            {
              text: '走过去，问他看见了什么',
              note: '他抓住你的手腕，说得很快。你没有甩开。',
              set: { incident: true }
            },
            {
              text: '站在人群外，觉得他又在瞎折腾',
              note: '他缓过神来，朝你这边硬撑着笑了笑。',
              set: { incident: true }
            },
            {
              text: '把他拉到街边，让他把话说明白',
              note: '他说了三遍，每一遍都更短。',
              set: { incident: true, opened: true }
            }
          ]
        },
        {
          id: 'cr3',
          time: '深夜 · 研究所',
          kind: '日常',
          text: '深夜，你抱着一叠推算来找他。他正对着一盘香蕉发呆，看见你，说：助手来得正好。',
          choices: [
            {
              text: '把纸拍在桌上：别叫我助手',
              note: '他缩了缩脖子，把椅子往你这边拖了拖。'
            },
            {
              text: '问他这里到底在研究什么',
              note: '他一本正经地讲了半天，你只听懂一半。',
              set: { lab: true }
            },
            {
              text: '问他，是不是真的相信那晚看见的事',
              note: '他难得没开玩笑：我信。',
              set: { lab: true, opened: true },
              lock: { need: function (s) { return !!s.flags.greeted; }, why: '你还没弄明白他是认真的还是在胡闹' }
            }
          ]
        },
        {
          id: 'cr4',
          time: '八月 · 秋叶原街头',
          kind: '日常',
          text: '周末，你在秋叶原买东西。橱窗里有一顶浅蓝色的帽子，旁边站着一个说话很慢的少女，盯了很久。',
          choices: [
            {
              text: '走过去，问她是不是喜欢这顶',
              note: '她点点头，又小声说只是看看。',
              set: { hat: true, care: true }
            },
            {
              text: '站在旁边，看她犹豫',
              note: '她看了很久，最后还是走开了。'
            },
            {
              text: '陪她进店，帮她挑一顶合适的',
              note: '她戴上帽子，开心地转了一圈。',
              set: { hat: true, soft: true }
            }
          ]
        },
        {
          id: 'cr5',
          time: '深夜 · 研究所',
          kind: '日常',
          text: '夜里，有人提着东西来研究所，把机器的数据摊在桌上。你站在白板前，看着那几行数字。',
          choices: [
            {
              text: '抓起笔，把数据从头算一遍',
              note: '算到天亮，你在最后一行画了个圈。',
              set: { data: true }
            },
            {
              text: '给桌上每个人倒了杯茶，再继续算',
              note: '茶凉了两次，数字终于对上了。',
              set: { data: true, care: true }
            },
            {
              text: '把外套披在打瞌睡的人肩上',
              note: '对方迷迷糊糊地道了谢。',
              set: { data: true }
            }
          ]
        },
        {
          id: 'cr6',
          time: '八月末 · 雨中',
          kind: '日常',
          text: '八月末，秋叶原下起了雨。你撑伞站在研究所楼下，问他：你是不是相信时间可以倒回去？',
          choices: [
            {
              text: '把伞往他那边偏了偏：那我陪你查',
              note: '他看了你很久，才说：好。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你还没想好要不要陪他查到底' }
            },
            {
              text: '把伞递给他，自己走进雨里',
              note: '他没撑伞，追上来两步，又停住了。',
              set: { stayed: true }
            },
            {
              text: '和他回研究所，把湿外套挂起来',
              note: '桌上摆着热好的饭。他说：那就边吃边谈。'
            }
          ]
        }
      ],
      endings: [
        { id: 'cr_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '雨里的伞', text: '他把一叠推算推到你面前，问你愿不愿意一起查到底。\n你说好，他笑得比平时爽快得多。', epitaph: '有些答案要靠两个人一起找。' },
        { id: 'cr_lines', kind: '收束', when: function (s) { return s.flags.stayed; }, title: '还没解开的线', text: '八月结束，街上恢复了平常的样子。他塞给你的那几页推演，还有些线头没接上。\n他说：明天继续。', epitaph: '线头还乱着，至少有人一起理。' },
        { id: 'cr_hat', kind: '收束', when: function (s) { return (s.flags.hat || s.flags.care); }, title: '橱窗前的帽子', text: '说话很慢的少女把新旧两顶帽子并排摆在桌上，说只要大家都在，她就不怕。', epitaph: '有些日子看起来什么都没发生，却已经是最好的那一段。' },
        { id: 'cr_belief', kind: '收束', when: function (s) { return (s.flags.lab || s.flags.opened); }, title: '没说出口的相信', text: '你嘴上叫他别瞎折腾，却每天下课都绕到研究所看一眼。\n八月最后一天，你在门口站了很久，才推门进去。', epitaph: '不相信的话说了一整个夏天，脚步却没停过。' },
        { id: 'cr_plain', kind: '收束', when: function () { return true; }, title: '一个人的研究所', text: '夜里，研究所的灯没有亮。你撑着伞从楼下经过，没有上去。', epitaph: '如果当时停下来问一句，也许这个夏天会不一样。' }
      ]
    },
    {
      id: 'mayuri',
      name: '说话慢吞吞的少女',
      intro: { setting: '八月，东京秋叶原。电器街的招牌一直亮到深夜。', role: '你是常去研究所送饭的少女。' },
      events: [
        {
          id: 'ma1',
          time: '八月 · 研究所',
          kind: '日常',
          text: '你拎着饭盒去研究所。他正蹲在地上拆一台旧机器：来得正好，帮我看时间。',
          choices: [
            {
              text: '放下饭盒，认真替他看表',
              note: '他按了三次开关，你一次也没记错。',
              set: { greeted: true }
            },
            {
              text: '把饭盒放上桌：先吃饭',
              note: '他嘴上嫌你打断实验，筷子倒拿得很快。',
              set: { greeted: true }
            },
            {
              text: '把勺子摆好，再开口说话',
              note: '饭还热着。',
              set: { greeted: true }
            }
          ]
        },
        {
          id: 'ma2',
          time: '八月 · 广播会馆前',
          kind: '日常',
          text: '傍晚，他站在广播会馆前的人群中间，脸色发白，反复说里面有人倒下了。你挤了进去。',
          choices: [
            {
              text: '挤到他身边，拉住他的手',
              note: '他愣了几秒，声音慢慢稳了下来。',
              set: { incident: true }
            },
            {
              text: '站在人群外，等他自己出来',
              note: '他低头穿过人群，没再回头看会馆。',
              set: { incident: true }
            },
            {
              text: '把伞撑到他头顶',
              note: '雨还没下，伞却先打开了。',
              set: { incident: true, soft: true }
            }
          ]
        },
        {
          id: 'ma3',
          time: '深夜 · 研究所',
          kind: '日常',
          text: '夜里，他把自己关在研究所不肯回家。你端着热饭进去，看见他正对着一盘香蕉发呆。',
          choices: [
            {
              text: '把碗放到他手边：先吃，再想',
              note: '他乖乖吃完，才小声说了谢谢。',
              set: { care: true }
            },
            {
              text: '坐在旁边，陪他一起看着那盘香蕉',
              note: '你们就这样坐了很久。',
              set: { soft: true }
            },
            {
              text: '问他，是不是怕再看见那个人倒下',
              note: '他没回答，只把碗握得更紧了。',
              set: { care: true, opened: true },
              lock: { need: function (s) { return !!s.flags.greeted; }, why: '你还没弄明白他在怕什么' }
            }
          ]
        },
        {
          id: 'ma4',
          time: '八月 · 秋叶原街头',
          kind: '日常',
          text: '周末，你一个人上街。在一家店门口，你盯着橱窗里一顶浅蓝色的帽子看了很久。',
          choices: [
            {
              text: '站在橱窗前，看了又看',
              note: '店员出来打招呼，你慌忙摆手说只是看看。',
              set: { hat: true }
            },
            {
              text: '掏出钱包数了数，又放了回去',
              note: '好看是好看，就是有点贵。'
            },
            {
              text: '走进店里，问能不能试戴',
              note: '帽子戴上后，你在镜子前站了很久。',
              set: { hat: true, soft: true }
            }
          ]
        },
        {
          id: 'ma5',
          time: '深夜 · 研究所',
          kind: '日常',
          text: '夜里，研究所里有人对着一台机器算了一整晚。你帮不上忙，就一遍遍给大家添茶。',
          choices: [
            {
              text: '把凉掉的茶换掉，再给每人披件外套',
              note: '有人抬头笑了笑，说辛苦了。',
              set: { tea: true, care: true }
            },
            {
              text: '站在旁边，听她们讲那些难懂的话',
              note: '对方讲得很耐心，偶尔停下来问你听懂没有。'
            },
            {
              text: '给大家各盛一碗夜宵',
              note: '有人边吃边说：这要是真的，够我们忙一辈子。',
              set: { tea: true }
            }
          ]
        },
        {
          id: 'ma6',
          time: '八月末 · 雨中',
          kind: '日常',
          text: '八月末，下起了雨。他站在研究所门口，望着对面广播会馆的钟。你撑伞走过去，站到他身边。',
          choices: [
            {
              text: '告诉他：不管发生什么，都别一个人扛',
              note: '他愣了很久，伸手替你扶正了伞。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你还没准备好把心里的话说出来' }
            },
            {
              text: '把伞往他那边挪了挪：我在',
              note: '他嗯了一声，声音有点闷。',
              set: { stayed: true }
            },
            {
              text: '拉他回去，叫大家一起吃顿热饭',
              note: '灯亮起来时，连最冲的那个人都笑了。'
            }
          ]
        }
      ],
      endings: [
        { id: 'ma_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '橱窗前的帽子', text: '雨停后，他把那顶浅蓝色的帽子买了下来，戴在你头上，说只要你在，他就不怕。', epitaph: '有些日子看起来什么都没发生，却已经是最好的那一段。' },
        { id: 'ma_store', kind: '收束', when: function (s) { return s.flags.stayed; }, title: '便利店门口', text: '他最近总很晚才回来，你就每天在便利店门口等他。\n你说他要是敢先放弃，你会比那些怪事更烦人。', epitaph: '嘴上最凶的人，往往是最先不肯松开手的人。' },
        { id: 'ma_two', kind: '收束', when: function (s) { return (s.flags.tea || s.flags.hat); }, title: '两杯凉掉的茶', text: '研究所来的人多了。有人口气很冲，走时却会顺手把垃圾带下去。', epitaph: '她的嘴很硬，茶却每次都会喝完。' },
        { id: 'ma_care', kind: '收束', when: function (s) { return (s.flags.care || s.flags.opened); }, title: '没说出口的担心', text: '你每天照常送饭、添茶，从不问那些机器和数字。\n八月最后一天，你依旧把饭盒放在他手边。', epitaph: '不懂那些也没关系，饭总是要吃的。' },
        { id: 'ma_plain', kind: '收束', when: function () { return true; }, title: '一个人的便利店', text: '夜里，你一个人站在便利店门口，手里拎着两份夜宵。\n钟响了，你把多出来的那份放进了包里。', epitaph: '有些等待，没等来要等的人。' }
      ]
    }
  ]
});
