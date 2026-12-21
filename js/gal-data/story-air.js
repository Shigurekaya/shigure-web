/* AIR */
(window.GalProtagonistData = window.GalProtagonistData || { stories: [] }).stories.push({
  id: 'air',
  seedKey: 'I',
  reveal: { title: '《AIR》', note: 'Key 于 2000 年发售的作品。这次把视角交给了原作里的三位“她”。人物只用身份相称，剧情经过大幅删减与重新编写，与官方无关。' },
  traits: [
    { name: '有礼貌', desc: '' },
    { name: '嘴硬', desc: '' },
    { name: '认真', desc: '' },
    { name: '细心', desc: '' }
  ],
  heroines: [
    {
      id: 'misuzu',
      name: '爱看天空的少女',
      intro: { setting: '夏天，一座靠海的小镇。', role: '你是镇上的女孩。' },
      events: [
        {
          id: 'mi1',
          time: '夏天 · 海边',
          kind: '日常',
          text: '堤防边，一个背着木偶箱的旅人在演提线木偶。你一直看到最后。',
          choices: [
            {
              text: '走过去，小声问：能再演一次吗？',
              note: '他二话不说，又把木偶举了起来。',
              set: { greeted: true }
            },
            {
              text: '把口袋里的糖递过去',
              note: '他接过糖：这样就有力气再演一场。',
              set: { greeted: true, opened: true }
            },
            {
              text: '站在远处看完，没有上前',
              note: '散场后，堤防边又安静下来。'
            }
          ]
        },
        {
          id: 'mi2',
          time: '夏天 · 家门口',
          kind: '日常',
          text: '旅人说钱快用完了，今晚不知道住哪里。你把他领回了家，桌上摆着切开的西瓜。',
          choices: [
            {
              text: '替他拉开椅子',
              note: '他把木偶箱放在脚边，坐得笔直。',
              set: { home: true }
            },
            {
              text: '把最中间那块西瓜推给他',
              note: '他愣了一下，咬了一大口，连籽都忘了吐。',
              set: { home: true, soft: true }
            },
            {
              text: '自己先吃了一块，才想起要说话',
              note: '房间里一时只有吃瓜的声音。',
              set: { home: true }
            }
          ]
        },
        {
          id: 'mi3',
          time: '夏天 · 岸边',
          kind: '日常',
          text: '傍晚，你带旅人去海边。你说想看看更远的地方，可自己很少离开这座小镇。',
          choices: [
            {
              text: '指着海平线：以后一起去更远的海边',
              note: '他眼睛一亮：好，等我攒够路费。',
              set: { promised: true, opened: true },
              lock: { need: function (s) { return !!s.flags.greeted; }, why: '你们才认识不久，你还不好意思说这个' }
            },
            {
              text: '把一只冲上岸的贝壳放进他的箱子',
              note: '他说：这是我收过最轻的行李。',
              set: { promised: true }
            },
            {
              text: '坐在堤上，看天一点点暗下来',
              note: '海风吹过来，谁也没有先说话。'
            }
          ]
        },
        {
          id: 'mi4',
          time: '夏天 · 廊下',
          kind: '日常',
          text: '午后，你坐在廊下看天空。风不大，风铃偶尔响一声。',
          choices: [
            {
              text: '倒一杯凉茶，放在自己手边',
              note: '茶很快就凉了，你还是没有起身。',
              set: { daily: true }
            },
            {
              text: '把蒲扇摇了几下，又停住',
              note: '蝉鸣填满了整个院子。'
            },
            {
              text: '数云的缝隙，看会不会漏下阳光',
              note: '数着数着，自己先笑了。',
              set: { daily: true, soft: true }
            }
          ]
        },
        {
          id: 'mi5',
          time: '夏天 · 神社',
          kind: '日常',
          text: '傍晚，你走到神社石阶上。石阶被太阳晒了一天，还留着一点热。',
          choices: [
            {
              text: '坐下来，把带来的团子吃完',
              note: '甜味在嘴里停了很久。',
              set: { shrine: true }
            },
            {
              text: '帮石阶边的人捡起滚落的团子签',
              note: '对方道了谢，说下次请你一串。',
              set: { shrine: true, care: true }
            },
            {
              text: '看完夕阳才慢慢往回走',
              note: '坡道上的影子被拉得很长。'
            }
          ]
        },
        {
          id: 'mi6',
          time: '夏日祭前 · 廊下',
          kind: '日常',
          text: '夏日祭快到了。旅人站在廊下问你，还会在这里待多久。风里有一点要变天的味道。',
          choices: [
            {
              text: '说：至少留到祭典结束。你呢？',
              note: '他笑了笑：那我把木偶的线再检查一遍。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你还没想好要不要开口留他' }
            },
            {
              text: '低头说：不知道，但不会不告而别',
              note: '他点点头，把这句话轻轻重复了一遍。',
              set: { stayed: true }
            },
            {
              text: '看着风铃，没有立刻回答',
              note: '风铃又响了一声。有些话，今晚说不完。'
            }
          ]
        }
      ],
      endings: [
        { id: 'mi_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '廊下的风铃', text: '祭典前夜，你把一颗糖塞进他手里。他没问以后，只说今晚的风铃很好听。', epitaph: '有人把家门打开，夏天就不再只是路过。' },
        { id: 'mi_summer', kind: '收束', when: function (s) { return s.flags.stayed; }, title: '还没结束的夏天', text: '他每天傍晚在廊下修木偶，你坐在旁边看天。夏日祭的鼓声越来越近了。', epitaph: '夏天还长，木偶箱还靠在门边。' },
        { id: 'mi_daily', kind: '收束', when: function (s) { return (s.flags.daily || s.flags.shrine); }, title: '石阶上的傍晚', text: '你后来又去了神社。石阶还是那样热，团子还是那样甜。', epitaph: '有些日子，不需要谁陪着也过得很好。' },
        { id: 'mi_candy', kind: '收束', when: function (s) { return (s.flags.promised || s.flags.opened); }, title: '没说出口的挽留', text: '他说祭典结束就走，你说好，却偷偷把那颗糖放回了他的木偶箱。', epitaph: '约好了一起看海，却没约好什么时候。' },
        { id: 'mi_plain', kind: '收束', when: function () { return true; }, title: '空舞台', text: '夏日祭前一天，他背着木偶箱离开了小镇。堤防边的小舞台空了。', epitaph: '如果当时多说一句就好了。' }
      ]
    },
    {
      id: 'kano',
      name: '爱开玩笑的少女',
      intro: { setting: '夏天，一座靠海的小镇。', role: '你是镇上诊所的女孩。' },
      events: [
        {
          id: 'ka1',
          time: '夏天 · 神社石阶',
          kind: '日常',
          text: '你坐在神社石阶上，看见一个背着木偶箱的旅人走上来。',
          choices: [
            {
              text: '拍拍身边的石阶，让他在这儿演',
              note: '他在石阶下摆开场子，你托着下巴看得很认真。',
              set: { greeted: true }
            },
            {
              text: '假装不感兴趣，偷偷看他的箱子',
              note: '他笑着把箱盖掀开一条缝，又很快合上。',
              set: { greeted: true }
            },
            {
              text: '抛过去一个冷笑话，看他接不接得住',
              note: '他愣了一下，然后真的笑了。',
              set: { greeted: true, opened: true }
            }
          ]
        },
        {
          id: 'ka2',
          time: '夏天 · 神社',
          kind: '日常',
          text: '第二天，旅人又路过神社。你凑过去，问他木偶是怎么动的。',
          choices: [
            {
              text: '拉他坐在台阶上，让他从头讲',
              note: '他讲得很慢，你听得比上课还认真。',
              set: { learn: true }
            },
            {
              text: '趁他不注意，伸手去碰木偶的线',
              note: '他连忙护住箱子，又好气又好笑。',
              set: { learn: true, soft: true }
            },
            {
              text: '听了一半就跑去诊所帮忙',
              note: '临走时你回头喊：明天继续讲！',
              set: { learn: true }
            }
          ]
        },
        {
          id: 'ka3',
          time: '夏天 · 石阶',
          kind: '日常',
          text: '傍晚，你一个人坐在石阶上，不像平时那样笑。旅人走来，把一只小木偶放在你旁边。',
          choices: [
            {
              text: '笑着拿起木偶：吵不吵你都受着',
              note: '他在旁边坐下：热闹一点挺好的。',
              set: { honest: true }
            },
            {
              text: '把脸埋进膝盖，好一会儿没说话',
              note: '他没有催，只是陪你坐了一会儿。',
              set: { soft: true }
            },
            {
              text: '问他：总在笑的人，别人是不是就不会担心了',
              note: '他想了想：会笑的人累了，也要有人看出来。',
              set: { honest: true, opened: true },
              lock: { need: function (s) { return !!s.flags.greeted; }, why: '你还不习惯在他面前说真心话' }
            }
          ]
        },
        {
          id: 'ka4',
          time: '夏天 · 海边',
          kind: '日常',
          text: '你提着西瓜去海边，说要给自己放个假。沙子很烫，海风却很舒服。',
          choices: [
            {
              text: '把西瓜埋进浅沙里冰一会儿',
              note: '挖出来时，西瓜凉了很多。',
              set: { melon: true }
            },
            {
              text: '切成小块，自己先吃了两口',
              note: '甜汁顺着指尖往下滴。'
            },
            {
              text: '喊路过的人一起来分',
              note: '大家围着，你讲了两个笑话，有一个没有冷场。',
              set: { melon: true, care: true }
            }
          ]
        },
        {
          id: 'ka5',
          time: '夏天 · 诊所',
          kind: '日常',
          text: '下午，你在诊所帮忙。门口来了人取药，站着有点犹豫。',
          choices: [
            {
              text: '迎出去，请对方进来坐',
              note: '对方小声说了要拿的药名。',
              set: { clinic: true }
            },
            {
              text: '把药包好，递过去',
              note: '对方接过药，很轻地说了句谢谢。',
              set: { care: true }
            },
            {
              text: '送对方到坡道口，一路找话说',
              note: '对方大多只是点头，临走时却笑了一下。',
              set: { clinic: true }
            }
          ]
        },
        {
          id: 'ka6',
          time: '夏日祭前 · 石阶',
          kind: '日常',
          text: '夏日祭前一晚，你坐在石阶上。旅人提着木偶箱走上来，在你旁边坐下。',
          choices: [
            {
              text: '收起笑：祭典那天，你一定要在',
              note: '他看着你，认真地点了点头。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你还没想好要不要让他看见你不笑的样子' }
            },
            {
              text: '笑着拍他的肩：明天可别演砸了',
              note: '他也笑了：演砸了也能逗你笑。',
              set: { stayed: true }
            },
            {
              text: '把准备好的笑话又练了一遍',
              note: '练到第三遍，你自己先笑场了。'
            }
          ]
        }
      ],
      endings: [
        { id: 'ka_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '石阶上的玩笑', text: '夏日祭那天，他演了一场很长的木偶戏。散场后，你在石阶上说要讲一个秘密，讲到一半自己先笑场了。', epitaph: '玩笑里也有认真，只是你不喜欢说破。' },
        { id: 'ka_quiet', kind: '收束', when: function (s) { return s.flags.stayed; }, title: '不笑的时候', text: '他把一只小木偶留在石阶上，说心里吵的时候，就看看它。\n你嘴上嫌他多事，还是把它收进了袖子。', epitaph: '他看见过你不笑的样子，也没有走开。' },
        { id: 'ka_melon', kind: '收束', when: function (s) { return (s.flags.melon || s.flags.clinic); }, title: '海边的西瓜', text: '你后来又提着西瓜去海边。沙子还是那样烫，人却少了一些。', epitaph: '有人听得出，哪种笑是真的。' },
        { id: 'ka_joke', kind: '收束', when: function (s) { return (s.flags.honest || s.flags.opened); }, title: '没说完的玩笑', text: '那句“祭典之后还来不来”，你练了好几遍，最后还是用玩笑说了出来。', epitaph: '玩笑开惯了，真心话就藏在后半句里。' },
        { id: 'ka_plain', kind: '收束', when: function () { return true; }, title: '一个人的石阶', text: '夏日祭到了，旅人没有来。你照旧笑着和路过的人打招呼。', epitaph: '笑给别人看，自己知道是空的。' }
      ]
    },
    {
      id: 'minagi',
      name: '话很少的少女',
      intro: { setting: '夏天，一座靠海的小镇。', role: '你是住在坡道附近的女孩。' },
      events: [
        {
          id: 'na1',
          time: '夏天 · 坡道',
          kind: '日常',
          text: '你一个人走在坡道上。背着木偶箱的旅人迎面上来，朝你点了点头。',
          choices: [
            {
              text: '也点了点头，继续往上走',
              note: '木偶箱在他背上轻轻晃着。',
              set: { greeted: true }
            },
            {
              text: '放慢脚步，和他并肩走一段',
              note: '他也没有加快。',
              set: { greeted: true, opened: true }
            },
            {
              text: '停在原地，等他先走过去',
              note: '他经过时，小声说了句：打扰了。'
            }
          ]
        },
        {
          id: 'na2',
          time: '夏天 · 坡道树荫',
          kind: '日常',
          text: '第二天，旅人坐在坡道的树荫下修木偶。看见你，他把箱子打开一角。',
          choices: [
            {
              text: '蹲下来，看他把线接好',
              note: '接完，他抬头问：好看吗？你点了点头。',
              set: { watch: true }
            },
            {
              text: '只看了一眼，继续往上走',
              note: '身后传来箱子轻轻合上的声音。',
              set: { watch: true }
            },
            {
              text: '把一枚贝壳放在箱盖上，没有说话',
              note: '他愣了一下，小心地收了起来。',
              set: { watch: true, soft: true }
            }
          ]
        },
        {
          id: 'na3',
          time: '夏天 · 坡道',
          kind: '日常',
          text: '傍晚，旅人站在坡道边，说自己快没有地方住了。你想起山脚那户亮着灯的人家。',
          choices: [
            {
              text: '轻声说：往那边走，那家会收留人',
              note: '他顺着你指的方向看了看，说了谢谢。',
              set: { pointed: true }
            },
            {
              text: '没说话，把手里的贝壳递给他',
              note: '他小心地接过去，放进了口袋。',
              set: { soft: true }
            },
            {
              text: '问他打算在镇上待多久',
              note: '他说不知道。你低下头，没再问。',
              set: { pointed: true, opened: true },
              lock: { need: function (s) { return !!s.flags.greeted; }, why: '你还不习惯对别人说这么多话' }
            }
          ]
        },
        {
          id: 'na4',
          time: '夏天 · 屋檐',
          kind: '日常',
          text: '午后下起阵雨。你撑着伞站在坡道的屋檐下，听雨落在石板上。',
          choices: [
            {
              text: '往旁边让了让，给后来躲雨的人腾地方',
              note: '对方收了伞，朝你笑了笑。',
              set: { rain: true, care: true }
            },
            {
              text: '低头看雨，没有说话',
              note: '雨线又密了一些。'
            },
            {
              text: '把伞稍微向外倾，挡一挡溅起的水',
              note: '裤脚还是湿了一小块。',
              set: { rain: true }
            }
          ]
        },
        {
          id: 'na5',
          time: '夏天 · 神社',
          kind: '日常',
          text: '雨停后，你路过神社。石阶上放着两串团子，像是等人来拿。',
          choices: [
            {
              text: '走过去，拿起一串，小口吃完',
              note: '甜味很淡，刚好。',
              set: { shrine: true }
            },
            {
              text: '只看了一眼，继续往前走',
              note: '石阶渐渐落在身后。'
            },
            {
              text: '留下一枚贝壳，当作交换',
              note: '风吹过，纸签轻轻动了一下。',
              set: { shrine: true, soft: true }
            }
          ]
        },
        {
          id: 'na6',
          time: '夏日祭前 · 坡道',
          kind: '日常',
          text: '夏日祭前一天，你在坡道上等他。口袋里，攥着一枚挑了很久的贝壳。',
          choices: [
            {
              text: '把贝壳放在他的木偶箱上，问他祭典后还走不走',
              note: '他看着贝壳：那要看有没有人愿意我留下。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你还不确定他会不会留下' }
            },
            {
              text: '把贝壳塞回口袋，只朝他点点头',
              note: '他也点了点头，像第一次见面时那样。',
              set: { stayed: true }
            },
            {
              text: '多站一会儿，听他讲旅行的故事',
              note: '故事讲到一半，坡下有人喊他的名字。'
            }
          ]
        }
      ],
      endings: [
        { id: 'na_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '坡道上的点头', text: '夏日祭那天，他在坡道上等你。他把一枚小贝壳放进你手心，点了点头。\n这一次，你没有立刻走开。', epitaph: '沉默也可以是一种留下。' },
        { id: 'na_story', kind: '收束', when: function (s) { return s.flags.stayed; }, title: '听你说完', text: '他每天都在坡道上停一会儿，讲一段旅行里的事。你听得多，说得少，他从不催。', epitaph: '话少的人，也会把一个人的故事记全。' },
        { id: 'na_rain', kind: '收束', when: function (s) { return (s.flags.rain || s.flags.shrine); }, title: '雨后的石阶', text: '雨后的神社很安静。你又去坐了一会儿，谁也没有来打扰。', epitaph: '有些安静，是自己选的。' },
        { id: 'na_shell', kind: '收束', when: function (s) { return (s.flags.pointed || s.flags.opened); }, title: '没说出口的那句话', text: '你每天傍晚站在坡道上，看他的木偶箱从坡下慢慢上来。祭典的事，你一直没问。', epitaph: '想问的话，在嘴边停了一整个夏天。' },
        { id: 'na_plain', kind: '收束', when: function () { return true; }, title: '一个人的坡道', text: '夏日祭那天，坡道上没有他的身影。雨落下来，你收起伞，慢慢往家走。', epitaph: '有些人只是路过坡道，没有停下来。' }
      ]
    }
  ]
});
