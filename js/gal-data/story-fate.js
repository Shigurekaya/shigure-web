/* Fate */
(window.GalProtagonistData = window.GalProtagonistData || { stories: [] }).stories.push({
  id: 'fate',
  seedKey: 'D',
  reveal: { title: '《Fate/stay night》', note: 'TYPE-MOON 于 2004 年发售的作品。这次把视角交给了原作里的三位“她”。人物只用身份相称，剧情经过大幅删减与重新编写，与官方无关。' },
  traits: [
    { name: '有礼貌', desc: '' },
    { name: '嘴硬', desc: '' },
    { name: '认真', desc: '' },
    { name: '细心', desc: '' }
  ],
  heroines: [
    {
      id: 'rin',
      name: '人前完美的优等生',
      intro: { setting: '冬木市，一座白天看起来很安静的城市。', role: '你是学院里的优等生。' },
      events: [
        {
          id: 'r1',
          time: '白天 · 学校走廊',
          kind: '日常',
          text: '午休时，你在走廊尽头叫住守着老宅的同级生，问他昨晚家里有没有怪事。他的眼神躲了一下。',
          choices: [
            {
              text: '收起客套：你已经看见了吧',
              note: '他沉默了一会儿，点了点头。',
              set: { greeted: true }
            },
            {
              text: '不追问，塞给他一张护身符',
              note: '他捏着那张纸，站了很久。',
              set: { greeted: true }
            },
            {
              text: '把护身符按进他手里：晚上别乱跑',
              note: '他应了一声，脚步比刚才稳了一点。',
              set: { greeted: true, opened: true }
            }
          ]
        },
        {
          id: 'r2',
          time: '夜 · 校舍后面',
          kind: '日常',
          text: '放学后，校舍后面有不寻常的气息。赶到时，帮忙的后辈站在阴影里，对面是一个看不清面目的人影。',
          choices: [
            {
              text: '现身喝止，把后辈护到身后',
              note: '人影退开了。后辈的手还在抖。',
              set: { night: true }
            },
            {
              text: '站在暗处，先看清对方要做什么',
              note: '人影停了一停，没有再靠近。',
              set: { night: true }
            },
            {
              text: '过去问后辈有没有受伤',
              note: '她摇摇头，眼睛却一直看着那边。',
              set: { night: true, care: true }
            }
          ]
        },
        {
          id: 'r3',
          time: '傍晚 · 老宅门口',
          kind: '日常',
          text: '傍晚，你提着东西来到老宅门口。开门的是沉默的骑士，她没有让开。',
          choices: [
            {
              text: '笑着说，自己是来送护身符的',
              note: '她回头看了看屋里，才侧身让你进去。',
              set: { visit: true }
            },
            {
              text: '把东西放在门口，转身离开',
              note: '走出几步，门开了一条缝。'
            },
            {
              text: '把护身符递过去，请她转交',
              note: '她接过符，轻轻点了点头。',
              set: { visit: true, opened: true }
            }
          ]
        },
        {
          id: 'r4',
          time: '傍晚 · 老宅',
          kind: '日常',
          text: '帮忙的后辈站在老宅院墙外，手里抱着一个袋子，犹豫着要不要进去。',
          choices: [
            {
              text: '走过去，问她在等什么',
              note: '她小声说，是家里多做的菜，想送过来。',
              set: { sakura: true }
            },
            {
              text: '朝她点点头，让她别太担心',
              note: '她怔了一下，轻轻点头。',
              set: { soft: true }
            },
            {
              text: '帮她按了门铃',
              note: '门开了。袋子终于送了进去。',
              set: { sakura: true, care: true }
            }
          ]
        },
        {
          id: 'r5',
          time: '夜 · 魔术练习',
          kind: '日常',
          text: '夜里，你在自家宅邸练习魔术。窗外忽然掠过一丝不寻常的气息，你停下了手。',
          choices: [
            {
              text: '走到窗边，仔细感受那股气息',
              note: '气息很快散了，方向是老宅那边。',
              set: { magic: true }
            },
            {
              text: '继续练习，把今天的课题做完',
              note: '宝石在掌心亮了一下，又暗了下去。',
              set: { magic: true }
            },
            {
              text: '给宝石重新注入魔力，收好备用',
              note: '你把它们一颗颗排好，心里踏实了一些。',
              set: { magic: true, careful: true }
            }
          ]
        },
        {
          id: 'r6',
          time: '清晨 · 老宅',
          kind: '日常',
          text: '天亮时，你回到老宅。他坐在台阶上，看见你，站了起来。',
          choices: [
            {
              text: '说：从今天起，我陪你一起查',
              note: '他怔了一下，郑重地点了点头。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你还没确定要不要把他拉进自己的计划' }
            },
            {
              text: '笑着摆摆手：今晚见',
              note: '他也挥挥手，眼下的青黑淡了一点。',
              set: { stayed: true }
            },
            {
              text: '把准备好的符纸留下，没有多说',
              note: '廊灯还亮着。你先走了。'
            }
          ]
        }
      ],
      endings: [
        { id: 'ri_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '门槛上的优等生', text: '你在老宅的门槛上坐了很久。他说，不想再装作看不见这座城市夜里的事。\n你答应和他一起查下去。', epitaph: '有人愿意把秘密分你一半，这件事本身就很重。' },
        { id: 'ri_night', kind: '收束', when: function (s) { return s.flags.stayed; }, title: '还没开始的争夺', text: '老宅的灯还亮着。能讲的规矩你都讲了，剩下的要他自己走。\n他说：明天见。', epitaph: '你已经听见了声音，只是还没走进那扇门。' },
        { id: 'ri_store', kind: '收束', when: function (s) { return (s.flags.sakura || s.flags.care); }, title: '院墙外的袋子', text: '帮忙的后辈后来又来过几次。袋子越来越轻，话却多了一点。', epitaph: '袋子一天比一天轻，门口的话却一天比一天多。' },
        { id: 'ri_lamp', kind: '收束', when: function (s) { return (s.flags.visit || s.flags.opened); }, title: '没说出口的担心', text: '你每天放学都绕到老宅看一眼，嘴上说是顺路。他每次都信了，还会给你留一盏廊灯。', epitaph: '玩笑说了很多，认真的一句还没说。' },
        { id: 'ri_plain', kind: '收束', when: function () { return true; }, title: '一个人的走廊', text: '这个冬天，你还是一个人查着那些旧档案。老宅的门关着，里面没有一点声音。', epitaph: '有些秘密，分出去一半才不会太重。' }
      ]
    },
    {
      id: 'sakura',
      name: '常来帮忙的后辈',
      intro: { setting: '冬木市，一座白天看起来很安静的城市。', role: '你是学院里的后辈。' },
      events: [
        {
          id: 's1',
          time: '白天 · 教室',
          kind: '日常',
          text: '放学后，你照常往老宅去。学长在教室里磨磨蹭蹭，像在等大家都走光。你想起昨晚在他家附近看见的光。',
          choices: [
            {
              text: '叫住他，问他昨晚在不在家',
              note: '他吓了一跳，支支吾吾说没什么。',
              set: { greeted: true }
            },
            {
              text: '低下头，假装什么都没看见',
              note: '他朝你点点头，背着包走了。'
            },
            {
              text: '把便当袋提得更紧，先走一步',
              note: '走廊里的灯一盏盏灭了。',
              set: { greeted: true }
            }
          ]
        },
        {
          id: 's2',
          time: '夜 · 校舍后面',
          kind: '日常',
          text: '夜里，你在校舍后面遇见一个看不清面目的人影。身后传来脚步声——学长竟然也来了。',
          choices: [
            {
              text: '骂他一句笨蛋，让他退后',
              note: '他不但没退，反而站到了你旁边。',
              set: { night: true }
            },
            {
              text: '头也不回：别碍事',
              note: '他咬着牙，没有走开。',
              set: { night: true }
            },
            {
              text: '把人影的方向指给他看',
              note: '他顺着你的手指看过去，脸白了一层。',
              set: { night: true, opened: true }
            }
          ]
        },
        {
          id: 's3',
          time: '傍晚 · 校门',
          kind: '日常',
          text: '第二天放学，优等生把你叫到走廊尽头，问你昨晚看见了什么。你说没什么。',
          choices: [
            {
              text: '反问她，为什么要打听这些',
              note: '她看了你很久：那就当我没问。',
              set: { rin: true }
            },
            {
              text: '低下头，从她身边走开',
              note: '她没有追上来。',
              set: { rin: true }
            },
            {
              text: '问她，昨晚那些人到底是冲谁来的',
              note: '她眯起眼：你果然看见了。',
              set: { rin: true, opened: true },
              lock: { need: function (s) { return !!s.flags.greeted; }, why: '你还不确定她值不值得你多问' }
            }
          ]
        },
        {
          id: 's4',
          time: '傍晚 · 老宅',
          kind: '日常',
          text: '傍晚，你在厨房把多做的菜装进袋子，想给老宅送过去。袋子扎好了，放在门口。',
          choices: [
            {
              text: '再打开看看，确认菜没有洒出来',
              note: '汤汁一点没漏。你把袋口重新扎紧。'
            },
            {
              text: '拎起袋子就出门，路上走得很快',
              note: '到老宅门口时，菜还是温的。',
              set: { yard: true }
            },
            {
              text: '又从柜子里拿了一盒点心，一起装进去',
              note: '袋子沉了一点，你提着它出了门。',
              set: { yard: true, care: true }
            }
          ]
        },
        {
          id: 's5',
          time: '夜 · 石阶',
          kind: '日常',
          text: '夜里，你把他约到山道的石阶上。风很大，纸页被吹得猎猎响。',
          choices: [
            {
              text: '把这座城市的争夺从头讲给他听',
              note: '他问：那我该做什么？你说：先活过今晚。',
              set: { teach: true }
            },
            {
              text: '把写满字的纸按住，不让风吹走',
              note: '纸角还是卷了。'
            },
            {
              text: '让他自己把听到的记下来',
              note: '他苦着脸写，字却很认真。',
              set: { teach: true, opened: true }
            }
          ]
        },
        {
          id: 's6',
          time: '清晨 · 石阶',
          kind: '日常',
          text: '天亮前，石阶上只剩你和他。他靠着栏杆打着瞌睡，手里攥着一张写满字的纸。',
          choices: [
            {
              text: '拿过那张纸：后半段我熟，我来补',
              note: '他没争，只把笔递给了你。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你还不习惯把后背交给别人' }
            },
            {
              text: '把纸推回去：自己的事自己记',
              note: '他苦着脸把纸收了回去。',
              set: { stayed: true }
            },
            {
              text: '叫他先回去睡一会儿',
              note: '他晃了晃，还是站稳了。'
            }
          ]
        }
      ],
      endings: [
        { id: 'sa_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '石阶上的纸条', text: '第二天夜里，你又在石阶上等他，递给他一张写满字的纸：既然下场了，就别拖后腿。\n转身走开时，你的脚步慢了半拍。', epitaph: '嘴上说着不在乎，手里却已经替他准备好了下一步。' },
        { id: 'sa_walk', kind: '收束', when: function (s) { return s.flags.stayed; }, title: '冷着脸的同行', text: '你们一前一后走过夜晚的街道。到了老宅门口，他问：明天还是这个时间？\n你嗯了一声，先走了。', epitaph: '并肩走着，就已经算是回答了。' },
        { id: 'sa_umbrella', kind: '收束', when: function (s) { return (s.flags.yard || s.flags.care); }, title: '门口的袋子', text: '骑士撑着伞在老宅门口等你，说优等生又来了，还带了一堆看不懂的东西。', epitaph: '话不多的人，撑的伞却刚好够两个人。' },
        { id: 'sa_care', kind: '收束', when: function (s) { return (s.flags.teach || s.flags.opened); }, title: '没说出口的在意', text: '你每天放学都绕路经过老宅，看见灯亮着才回家。他说你说话真不客气。', epitaph: '关心的话，被你包了一层刺。' },
        { id: 'sa_plain', kind: '收束', when: function () { return true; }, title: '一个人的放学路', text: '放学路上，你照旧一个人走。老宅的灯亮不亮，你都没再管。', epitaph: '不多管闲事，日子确实清净了很多。' }
      ]
    },
    {
      id: 'saber',
      name: '沉默的骑士',
      intro: { setting: '冬木市，一座白天看起来很安静的城市。', role: '你是被叫到这座城市的骑士。' },
      events: [
        {
          id: 'b1',
          time: '夜 · 储藏室',
          kind: '日常',
          text: '你在储藏室的圆里睁开眼。一个高中生举着灯站在门口，脸色比你还白。',
          choices: [
            {
              text: '收起剑，等他先开口',
              note: '他结结巴巴地说，自己什么都愿意做。',
              set: { greeted: true }
            },
            {
              text: '环顾四周',
              note: '储藏室很小，堆着旧箱子。他小声问你要不要喝水。',
              set: { greeted: true }
            },
            {
              text: '点头，表示自己听见了',
              note: '他松了口气，手还在抖。',
              set: { greeted: true }
            }
          ]
        },
        {
          id: 'b2',
          time: '清晨 · 储藏室',
          kind: '日常',
          text: '天亮了。他端来一碗热的东西，放在门边，问你吃得惯吗。',
          choices: [
            {
              text: '点头，安静地吃完',
              note: '他松了口气：不够还有。',
              set: { meal: true }
            },
            {
              text: '摇头，说自己不需要',
              note: '他没有收走，把碗往你这边推了推。'
            },
            {
              text: '把空碗放回门边',
              note: '碗沿还留着一点温度。',
              set: { meal: true, soft: true }
            }
          ]
        },
        {
          id: 'b3',
          time: '白天 · 老宅',
          kind: '日常',
          text: '白天，老宅里很安静。门口有人犹豫了很久，才抬手敲门。',
          choices: [
            {
              text: '打开门，问她有什么事',
              note: '帮忙的后辈低着头：我只是来看看这里有没有事。',
              set: { door: true, opened: true }
            },
            {
              text: '不出声，让她以为屋里没人',
              note: '她站了一会儿，把一袋东西放在门槛上就走了。'
            },
            {
              text: '隔着门，轻声问她有什么事',
              note: '她吓了一跳，小声说：我只是来看看。',
              set: { door: true },
              lock: { need: function (s) { return !!s.flags.greeted; }, why: '你还不习惯和这里的人说话' }
            }
          ]
        },
        {
          id: 'b4',
          time: '傍晚 · 老宅',
          kind: '日常',
          text: '傍晚，优等生来老宅串门。她坐在廊下，一边喝茶一边打量你：你就是被叫出来的那位？',
          choices: [
            {
              text: '点头，替她添了一杯茶',
              note: '她挑了挑眉：你这人比看上去懂规矩。',
              set: { tea: true }
            },
            {
              text: '安静地听她讲这座城市的旧事',
              note: '她讲的每一句，你都记在了心里。'
            },
            {
              text: '请她以后多照看这个家',
              note: '她淡淡地应了：有你在，这里倒不用我操心。',
              set: { tea: true }
            }
          ]
        },
        {
          id: 'b5',
          time: '夜 · 校舍后面',
          kind: '日常',
          text: '夜里，他迟迟没回来。你找到校舍后面，那里已经空了，地上只剩几道新鲜的痕迹。',
          choices: [
            {
              text: '握紧剑柄，在原地警戒了一会儿',
              note: '四周很静，没有人再出现。',
              set: { guard: true }
            },
            {
              text: '沿着他回去的方向找过去',
              note: '走到半路，看见老宅的灯还亮着。',
              set: { guard: true }
            },
            {
              text: '检查地上的痕迹',
              note: '你顺着痕迹追到校门口，记号还很新。',
              set: { guard: true, careful: true }
            }
          ]
        },
        {
          id: 'b6',
          time: '清晨 · 老宅',
          kind: '日常',
          text: '天亮时，他抱着膝盖坐在台阶上，像是整夜没睡。',
          choices: [
            {
              text: '走过去，问他愿不愿意让你留下',
              note: '他抬起头：不是你该不该留，是我希望你留。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你还没弄明白自己对他来说算什么' }
            },
            {
              text: '回到储藏室，把剑放在脚边',
              note: '他跟进来，在门口站了一会儿才离开。',
              set: { stayed: true }
            },
            {
              text: '把门口的空碗洗干净',
              note: '水声很轻。天亮了。'
            }
          ]
        }
      ],
      endings: [
        { id: 'sb_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '储藏室里的约定', text: '你把剑挂在墙上，说事情结束前会一直留在这里。\n他问要不要换间屋子，你摇摇头：这间就很好。', epitaph: '她从很远的地方来，却先在这个旧房子里安顿了下来。' },
        { id: 'sb_dawn', kind: '收束', when: function (s) { return s.flags.stayed; }, title: '老宅的清晨', text: '他每天清晨都端来一碗热的东西，放在门边。你不再说不需要，每次都吃完了。', epitaph: '有些话不必说出口，碗是空的就够了。' },
        { id: 'sb_tea', kind: '收束', when: function (s) { return (s.flags.tea || s.flags.door); }, title: '优等生的茶', text: '优等生成了老宅的常客。她总说是来看他的，坐下却总拉着你问东问西。', epitaph: '她嘴上说是顺便，茶却带了两份。' },
        { id: 'sb_door', kind: '收束', when: function (s) { return (s.flags.meal || s.flags.opened); }, title: '没说出口的来意', text: '帮忙的后辈偶尔在门口停下，往储藏室这边看一眼。你们隔着门对望，谁也没先开口。', epitaph: '门里门外，都还隔着一步。' },
        { id: 'sb_plain', kind: '收束', when: function () { return true; }, title: '空掉的储藏室', text: '这个冬天，你始终一个人守在储藏室里。他只在门口放下一碗东西。', epitaph: '被叫来这里，却还没想好要不要留下。' }
      ]
    }
  ]
});
