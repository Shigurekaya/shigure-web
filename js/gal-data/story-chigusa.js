/* 千恋万花 */
(window.GalProtagonistData = window.GalProtagonistData || { stories: [] }).stories.push({
  id: 'chigusa',
  seedKey: 'E',
  reveal: { title: '《千恋＊万花》', note: 'Yuzusoft 于 2016 年发售的作品。这次把视角交给了原作里的三位“她”。人物只用身份相称，剧情经过大幅删减与重新编写，与官方无关。' },
  traits: [
    { name: '有礼貌', desc: '' },
    { name: '嘴硬', desc: '' },
    { name: '认真', desc: '' },
    { name: '细心', desc: '' }
  ],
  heroines: [
    {
      id: 'miko',
      name: '端庄的巫女',
      intro: { setting: '春假，深山里的温泉小镇。神社正在筹备春日祭。', role: '你是神社的巫女。' },
      events: [
        {
          id: 'm1',
          time: '春假 · 春日祭',
          kind: '日常',
          text: '春日祭上，你在神社前跳奉纳舞。人群里，一个面生的少年安静地看着。',
          choices: [
            {
              text: '按礼节，朝人群微微点头',
              note: '他慌忙回礼，差点踩到旁边人的木屐。',
              set: { greeted: true }
            },
            {
              text: '把舞跳完，什么也不多想',
              note: '最后一个动作落下，人群里响起掌声。'
            },
            {
              text: '下台后，去神刀旁站一会儿',
              note: '刀身映着灯笼的光，安静得很。',
              set: { greeted: true }
            }
          ]
        },
        {
          id: 'm2',
          time: '春假 · 拔刀大会',
          kind: '日常',
          text: '第二天是拔刀大会。轮到那个少年时，他刚握住刀柄，神刀就折成了两截。',
          choices: [
            {
              text: '上前一步，替他向父亲求情',
              note: '父亲没有立刻开口。少年低声说了句谢谢。',
              set: { broke: true }
            },
            {
              text: '站在原地，等父亲发话',
              note: '父亲沉默了好一会儿：先把刀收好。',
              set: { broke: true }
            },
            {
              text: '先把断刀收好，再开口说话',
              note: '刀身还留着一点温热。',
              set: { broke: true, careful: true }
            }
          ]
        },
        {
          id: 'm3',
          time: '春假 · 婚约',
          kind: '日常',
          text: '傍晚，父亲把少年带到你面前：神刀认了这个人。折断神刀的人，要和你结婚。',
          choices: [
            {
              text: '先应下来：这是神社的规矩',
              note: '少年抬起头，有些意外地看着你。',
              set: { accepted: true }
            },
            {
              text: '问父亲，为什么折断刀就要结婚',
              note: '父亲只说，这是祖上留下的规矩。'
            },
            {
              text: '转问他自己的意思',
              note: '他想了很久：既然是我弄断的，我会负责。',
              set: { accepted: true, opened: true },
              lock: { need: function (s) { return !!s.flags.greeted; }, why: '你还不怎么了解他' }
            }
          ]
        },
        {
          id: 'm4',
          time: '春假 · 清晨',
          kind: '日常',
          text: '清晨，你在庭院里洒水。后院门没闩好，风把门吹得轻轻晃。',
          choices: [
            {
              text: '放下水勺，自己去把门闩好',
              note: '门闩归位时，发出轻轻一声。',
              set: { morning: true }
            },
            {
              text: '继续洒水，说回头再查',
              note: '水痕在石板上慢慢干了。',
              set: { morning: true }
            },
            {
              text: '去厨房蒸好馒头，先吃一个垫垫肚子',
              note: '热气扑在脸上，你清醒了一点。',
              set: { morning: true, soft: true }
            }
          ]
        },
        {
          id: 'm5',
          time: '春假 · 神刀',
          kind: '日常',
          text: '午后，你去神刀旁打扫。刀柄上落了一层细灰，像是有人刚刚离开。',
          choices: [
            {
              text: '坐下来，把灰一点点擦掉',
              note: '刀身渐渐亮了起来。',
              set: { sword: true }
            },
            {
              text: '一边打扫，一边把心里的事理一理',
              note: '理到一半，又被打断了。'
            },
            {
              text: '给神刀前供上一小碟点心',
              note: '点心的甜味在廊下停了很久。',
              set: { sword: true, care: true }
            }
          ]
        },
        {
          id: 'm6',
          time: '春假 · 春日祭最后一夜',
          kind: '日常',
          text: '春假的最后一晚，你再跳一次奉纳舞。少年站在台下，一直看着你。',
          choices: [
            {
              text: '跳完舞，问他春假后会不会留下',
              note: '他愣了一会儿，笑着说：我还没想过要走。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你还没有和他走近到能问这句话' }
            },
            {
              text: '跳完舞，下台后朝他点点头',
              note: '他也点了点头。有些话，不必今晚就说。',
              set: { stayed: true }
            },
            {
              text: '散场后，一个人去神刀旁站一会儿',
              note: '廊下很静。灯笼一盏盏灭了。'
            }
          ]
        }
      ],
      endings: [
        { id: 'm_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '神前的那句话', text: '舞散之后，他说：我还没想过要走。\n春假结束那天，他没有下山，留在了神社。', epitaph: '一把断了的刀，换来一句亲口问出的话。' },
        { id: 'm_after', kind: '收束', when: function (s) { return s.flags.stayed; }, title: '春假之后', text: '你没有问出口，他也没有许下什么。他说会回旅馆帮忙，但每天都会上山来。', epitaph: '有些约定不必说满，春天还会再来。' },
        { id: 'm_sword', kind: '收束', when: function (s) { return (s.flags.sword || s.flags.care); }, title: '刀旁的春天', text: '散场后，你又去神刀旁坐了一会儿。点心的碟子空了。', epitaph: '看得见刀的人，也看得见自己的心。' },
        { id: 'm_rule', kind: '收束', when: function (s) { return (s.flags.accepted || s.flags.opened); }, title: '没说出口的规矩', text: '他住进了神社，说话渐渐不再拘谨。只是那句想问他的话，你始终没有问出口。', epitaph: '礼数周全，却还差一句真心话。' },
        { id: 'm_cold', kind: '收束', when: function () { return true; }, title: '客气的距离', text: '春假过去，少年回了旅馆。偶尔在镇上遇见，你们客气地点点头，各自走开。', epitaph: '那个春假，你还没有来得及认识他。' }
      ]
    },
    {
      id: 'quick',
      name: '身手敏捷的少女',
      intro: { setting: '春假，深山里的温泉小镇。神社要办春日祭。', role: '你是在神社帮忙的少女。' },
      events: [
        {
          id: 'q1',
          time: '春假 · 春日祭',
          kind: '日常',
          text: '春日祭上，你守在神社门口。人群里，一个少年仰头看巫女跳舞，看得太入神，差点踩到供品。',
          choices: [
            {
              text: '提醒他让一让',
              note: '他吓了一跳，连忙退开，还认真道了歉。',
              set: { greeted: true }
            },
            {
              text: '不出声，继续观察他',
              note: '他看完舞，把供品摆正了才离开。',
              set: { greeted: true }
            },
            {
              text: '把差点被踩到的供品挪开',
              note: '供品稳稳停在原处。',
              set: { greeted: true }
            }
          ]
        },
        {
          id: 'q2',
          time: '春假 · 拔刀大会',
          kind: '日常',
          text: '第二天的拔刀大会上，那个少年刚握住神刀，刀就折成了两截。',
          choices: [
            {
              text: '先挡到巫女身前',
              note: '她轻轻按住你的肩：没关系。',
              set: { broke: true }
            },
            {
              text: '上前检查断口',
              note: '断口很齐，不像是硬掰断的。',
              set: { broke: true, careful: true }
            },
            {
              text: '把人群往后拦了拦',
              note: '场面总算安静下来。',
              set: { broke: true }
            }
          ]
        },
        {
          id: 'q3',
          time: '春假 · 神社',
          kind: '日常',
          text: '傍晚，巫女一个人站在廊下，望着庭院出神。你走过去，她也没有回头。',
          choices: [
            {
              text: '站到她身边，陪她一起看庭院',
              note: '过了很久，她轻声说了句谢谢。',
              set: { miko: true, care: true }
            },
            {
              text: '把一件外衣披在她肩上',
              note: '她拢了拢衣领，终于回过头来。',
              set: { miko: true, soft: true }
            },
            {
              text: '问她，是不是有心事',
              note: '她摇摇头，笑了笑：只是有点累。'
            }
          ]
        },
        {
          id: 'q4',
          time: '春假 · 第二天早上',
          kind: '日常',
          text: '第二天一早，少年搬进神社。你照老规矩，在廊下拦住了他。',
          choices: [
            {
              text: '先试探他两招',
              note: '他躲得狼狈，却始终没有还手。',
              set: { watch: true, opened: true }
            },
            {
              text: '收起短刃，问清楚来历',
              note: '他老老实实把旅馆的事说了一遍。',
              set: { watch: true }
            },
            {
              text: '吓唬他一下就收刀',
              note: '他松了口气，你却在心里给他记了一笔。'
            }
          ]
        },
        {
          id: 'q5',
          time: '春假 · 厨房',
          kind: '日常',
          text: '早上，你在厨房准备早饭。味噌汤的味道渐渐填满了廊下。',
          choices: [
            {
              text: '把锅盖掀开，闻了闻味道',
              note: '盐刚好。你点了点头。'
            },
            {
              text: '多做一份，摆到桌上',
              note: '筷子也多加了一双。',
              set: { cook: true, care: true }
            },
            {
              text: '盛一碗，先给巫女端过去',
              note: '她接过碗，朝你轻轻点头。',
              set: { cook: true }
            }
          ]
        },
        {
          id: 'q6',
          time: '春假 · 春日祭最后一夜',
          kind: '日常',
          text: '春假最后一晚，奉纳舞散了。少年留在廊下，帮巫女收拾灯笼。你袖子里，藏着一份还温着的点心。',
          choices: [
            {
              text: '走过去：我还没完全信你，不过——',
              note: '他笑着接话：那明天继续让我干活。',
              set: { stayed: true, asked: true }
            },
            {
              text: '把点心塞给他',
              note: '他愣了一下，认真说了声谢谢。',
              set: { stayed: true },
              lock: { need: function (s) { return !!s.flags.watch; }, why: '你们还没有熟到能塞点心的地步' }
            },
            {
              text: '把门交给他，自己去巡夜',
              note: '回来时，廊下的灯笼已经挂得整整齐齐。',
              set: { patrol: true }
            }
          ]
        }
      ],
      endings: [
        { id: 'q_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '多加一双筷子', text: '他把点心吃完，把纸包叠好还给你。后来，厨房里每天都多出一份他洗好的菜。\n春假后，他说想继续留在神社。你多拿了一双筷子放在桌上。', epitaph: '有些人的位置，是从一双筷子开始的。' },
        { id: 'q_watch', kind: '收束', when: function (s) { return s.flags.stayed; }, title: '还没完全信你', text: '春假结束前，他把行李搬回了神社。你嘴上嫌他笨手笨脚，交给他的事却越来越多。', epitaph: '嘴上说着还没信，心里已经把人留下了。' },
        { id: 'q_gate', kind: '收束', when: function (s) { return (s.flags.miko || s.flags.cook); }, title: '守门人的春天', text: '春假一过，你照旧守着神社的大门。廊下的味噌味，比往年淡了一些。', epitaph: '门守得滴水不漏，心里那点事却没有说。' },
        { id: 'q_sheath', kind: '收束', when: function (s) { return (s.flags.watch || s.flags.opened); }, title: '短刃收起来之后', text: '你们熟了一些，也还隔着一层。打个招呼，就各自去忙。', epitaph: '还没来得及为难他，春天就过去了。' },
        { id: 'q_plain', kind: '收束', when: function () { return true; }, title: '还在观察中', text: '春假结束，少年回了旅馆。你照旧守门，把他记在“待观察”那一栏。', epitaph: '观察期还没过，春天先过完了。' }
      ]
    },
    {
      id: 'spirit',
      name: '神秘的少女',
      intro: { setting: '春假，深山里的温泉小镇。神社里供着一把神刀。', role: '你是守在神刀旁的少女。' },
      events: [
        {
          id: 's1',
          time: '春假 · 春日祭',
          kind: '日常',
          text: '春日祭上，你飘在鸟居上看热闹。人群里的少年忽然抬头，朝你这边望了一眼。',
          choices: [
            {
              text: '朝他挥挥手，做个鬼脸',
              note: '他揉揉眼睛，又看了过来。',
              set: { seen: true }
            },
            {
              text: '躲到鸟居后面',
              note: '你听见他小声嘀咕：刚才那是……？',
              set: { seen: true }
            },
            {
              text: '飘回神刀旁边',
              note: '神刀轻轻震了一下。'
            }
          ]
        },
        {
          id: 's2',
          time: '春假 · 拔刀大会',
          kind: '日常',
          text: '第二天的拔刀大会上，少年握住神刀，“咔”的一声，刀断成了两截。只有你知道，神刀只是在闹脾气。',
          choices: [
            {
              text: '现身把刀复原',
              note: '断口在你手里重新合上。他指着你，半天说不出话。',
              set: { shown: true, opened: true }
            },
            {
              text: '先不出手，看他怎么办',
              note: '他把半截刀护在怀里，说会想办法修好。'
            },
            {
              text: '绕着他飞一圈，看他是不是真看得见',
              note: '他的目光跟着你转，脖子都酸了。',
              set: { shown: true, seen: true }
            }
          ]
        },
        {
          id: 's3',
          time: '春假 · 神刀',
          kind: '日常',
          text: '傍晚，你坐在神刀上生闷气。巫女来打扫，抬头朝你这边看了一眼。',
          choices: [
            {
              text: '飘到她身边，跟她抱怨',
              note: '她安静地听着，偶尔点点头。',
              set: { miko: true }
            },
            {
              text: '躲进刀里，谁也不想见',
              note: '刀身轻轻震了一下，像在安慰你。'
            },
            {
              text: '看她把神刀前的供品摆好',
              note: '她摆得很仔细，还合掌拜了拜。',
              set: { miko: true, care: true }
            }
          ]
        },
        {
          id: 's4',
          time: '春假 · 第二天早上',
          kind: '日常',
          text: '第二天一早，少年搬进神社。廊下传来短刃出鞘的声音，像是有人在拦他。',
          choices: [
            {
              text: '先一步提醒他躲开',
              note: '短刃擦着衣袖过去。他小声朝你的方向说了谢谢。',
              set: { helped: true }
            },
            {
              text: '蹲在墙头上看热闹',
              note: '他被堵得直举手，倒让拦他的人有些不好意思。',
              set: { helped: true }
            },
            {
              text: '事后，把神刀复原的秘密告诉他',
              note: '他听得很认真，还问了好几个问题。',
              set: { helped: true, secret: true },
              lock: { need: function (s) { return !!s.flags.shown; }, why: '你还没决定要把秘密告诉他' }
            }
          ]
        },
        {
          id: 's5',
          time: '春假 · 神社',
          kind: '日常',
          text: '午后，身手敏捷的少女在庭院里练短刃，一招一式都很利落。你飘在旁边看。',
          choices: [
            {
              text: '跟着她的动作比划',
              note: '当然，她看不见你。',
              set: { watch: true }
            },
            {
              text: '坐在墙头上，看她练完一整套',
              note: '她收刀时，额头上全是汗。'
            },
            {
              text: '吹了口气，把她的发带吹歪了',
              note: '她疑惑地摸了摸头发，四处看了看。',
              set: { watch: true, soft: true }
            }
          ]
        },
        {
          id: 's6',
          time: '春假 · 春日祭最后一夜',
          kind: '日常',
          text: '春假最后一晚，你浮在神刀上方，安静地看完奉纳舞。少年站在人群边，仰头望着你。',
          choices: [
            {
              text: '散场后，叫他来神刀旁说话',
              note: '他在神刀旁站了很久。你说：明天以后，也要来看我。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你们还没有熟到能开这个口' }
            },
            {
              text: '分他一点神刀的光，替他挡开夜风',
              note: '灯笼晃了一下，他抬头朝你笑了笑。',
              set: { stayed: true }
            },
            {
              text: '安静地看完舞，回到刀里',
              note: '神刀轻轻震了震。'
            }
          ]
        }
      ],
      endings: [
        { id: 's_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '明天也要来看我', text: '散场后，你说以后也要来看我。第二天真的带来了一小盒点心。\n从那以后，他每天都会来神刀旁，讲讲当天的事。', epitaph: '香火会断，供点心的人不会。' },
        { id: 's_seen', kind: '收束', when: function (s) { return (s.flags.stayed || s.flags.secret); }, title: '看得见的人', text: '他知道了神刀的秘密，也没有害怕，只问能帮你做点什么。\n别人看不见你，他却看得见。', epitaph: '守了这么多年，终于有人看得见你。' },
        { id: 's_regular', kind: '收束', when: function (s) { return (s.flags.miko || s.flags.watch); }, title: '神社里的日常', text: '巫女照旧每天来打扫神刀，身手敏捷的少女也照旧在庭院里练短刃。\n你飘在一旁看着，偶尔捉弄她们一下。', epitaph: '日子还是那些日子，身边的人却一直都在。' },
        { id: 's_step', kind: '收束', when: function (s) { return (s.flags.shown || s.flags.seen); }, title: '隔着一步的春天', text: '他每天来神刀旁，却还没弄明白你是谁。你也乐得装神秘。', epitaph: '他看见了你，只是还没看清。' },
        { id: 's_plain', kind: '收束', when: function () { return true; }, title: '神刀旁的少女', text: '春假结束，少年回了旅馆。你照旧坐在神刀旁，看着灯笼一盏盏熄灭。', epitaph: '守了这么多年，春天不过是一个接着一个。' }
      ]
    }
  ]
});
