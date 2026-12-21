/* eden* */
(window.GalProtagonistData = window.GalProtagonistData || { stories: [] }).stories.push({
  id: 'eden',
  seedKey: 'G',
  reveal: { title: '《eden*》', note: 'minori 于 2009 年发售的作品。这次把视角交给了原作的女主角。人物只用身份相称，剧情经过大幅删减与重新编写，与官方无关。' },
  traits: [
    { name: '有礼貌', desc: '' },
    { name: '嘴硬', desc: '' },
    { name: '认真', desc: '' },
    { name: '细心', desc: '' }
  ],
  heroines: [
    {
      id: 'sion',
      name: '研究所里的少女',
      intro: { setting: '人类大多已经乘船离开了地球。偏远的海岛上，藏着一座研究所。', role: '你是研究所里的少女。' },
      events: [
        {
          id: 'si1',
          time: '第一次见面',
          kind: '日常',
          text: '你坐在窗边，窗外只有围墙和灰白的天空。门开了，一个被派来看守你的军人走了进来。',
          choices: [
            {
              text: '请他坐下',
              note: '他犹豫了一下，在你对面坐了下来。',
              set: { greeted: true }
            },
            {
              text: '转回去继续看窗外',
              note: '他没走，在门边站了一会儿。'
            },
            {
              text: '问他，外面现在是什么样子',
              note: '他想了想，说：风比这里大。',
              set: { greeted: true, opened: true }
            }
          ]
        },
        {
          id: 'si2',
          time: '第一次外出',
          kind: '日常',
          text: '他带你第一次走出设施。你踩在泥土上，动作很慢，像在确认地面是不是真的。',
          choices: [
            {
              text: '慢慢走完这段路',
              note: '你蹲下去摸了很久的草，抬头时眼睛有点湿。',
              set: { out: true }
            },
            {
              text: '指给他看远处的山影',
              note: '你说书上讲，山的后面就是海。',
              set: { out: true, opened: true }
            },
            {
              text: '走累了，靠着墙歇一会儿',
              note: '鞋底沾满了泥。你盯着那些泥看了很久。',
              set: { out: true }
            }
          ]
        },
        {
          id: 'si3',
          time: '夜里 · 窗边',
          kind: '日常',
          text: '夜里，你问他：人类都离开以后，地球上还会剩下什么？他反问你怎么想。',
          choices: [
            {
              text: '说：会剩下还在呼吸的人',
              note: '他看了你许久：那请你暂时别走。',
              set: { talk: true }
            },
            {
              text: '说不知道，但可以一起想',
              note: '他把椅子往你这边挪了挪。',
              set: { soft: true }
            },
            {
              text: '问他，到时候会不会留下来',
              note: '他没有马上回答：我的任务还没结束。',
              set: { talk: true, opened: true },
              lock: { need: function (s) { return !!s.flags.greeted; }, why: '你还不知道他会不会认真回答' }
            }
          ]
        },
        {
          id: 'si4',
          time: '房间 · 日常',
          kind: '日常',
          text: '女仆来替你收拾房间。她叠好衣服，忽然说：你的时间，比看上去要复杂得多。',
          choices: [
            {
              text: '问她，外面的人是不是都走了',
              note: '她没抬头：船早就开走了。',
              set: { maid: true }
            },
            {
              text: '告诉她，你最近睡得好多了',
              note: '她停下手里的活，轻轻笑了一下。',
              set: { soft: true }
            },
            {
              text: '请她坐下，陪你说会儿话',
              note: '她合上记录本，在你旁边坐了一会儿。',
              set: { maid: true, care: true }
            }
          ]
        },
        {
          id: 'si5',
          time: '研究所 · 旧书',
          kind: '日常',
          text: '女仆搬来一箱旧书，放在你房间。书上落着灰，讲的都是很久以前的世界。',
          choices: [
            {
              text: '挑一本，一个人慢慢读',
              note: '读到一半，窗外的天已经暗了。',
              set: { books: true }
            },
            {
              text: '递给女仆一本，请她讲讲书里的地方',
              note: '她翻了翻：书里写的日子，已经过去很久了。',
              set: { books: true, care: true }
            },
            {
              text: '把书按顺序排好，发现少了一本',
              note: '你在空位上放了一张纸条，写着书名。'
            }
          ]
        },
        {
          id: 'si6',
          time: '深夜 · 走廊',
          kind: '日常',
          text: '走廊尽头贴着地球余生的倒计时，数字每天少一天。夜里，他站在告示前看了很久。',
          choices: [
            {
              text: '问他：如果我请你留下，你会怎么答',
              note: '他转过身：那我就留下。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你还没想好要不要问出那句话' }
            },
            {
              text: '拉拉他的袖子：回去吧，夜里凉',
              note: '他脱下外套，披在你肩上。',
              set: { stayed: true }
            },
            {
              text: '自己把告示又读了一遍',
              note: '数字不会说谎。你把这句话记在心里。'
            }
          ]
        }
      ],
      endings: [
        { id: 'si_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '没启程的船', text: '他说：那我就留下。走廊尽头的倒计时，又少了一天。', epitaph: '有人愿意留下来，倒计时就没有那么可怕。' },
        { id: 'si_window', kind: '收束', when: function (s) { return s.flags.stayed; }, title: '窗边的座位', text: '又一个夜里，你在窗边多放了一把椅子。\n围墙外的风比白天温和，你没有再问地球会剩下什么。', epitaph: '看守变成了陪伴，剩下的日子也没那么长了。' },
        { id: 'si_doctor', kind: '收束', when: function (s) { return (s.flags.maid || s.flags.books); }, title: '记录本旁', text: '女仆合上记录本，说你这段日子睡得比从前安稳。', epitaph: '有人数着剩下的日子，有人让剩下的日子多了点别的。' },
        { id: 'si_unasked', kind: '收束', when: function (s) { return (s.flags.talk || s.flags.opened); }, title: '还没问出口的事', text: '他每天都来坐一会儿，帮你吹掉旧书上的灰。那句“你会不会留下”，你始终没有问出口。', epitaph: '日子很静，问题还在心里。' },
        { id: 'si_plain', kind: '收束', when: function () { return true; }, title: '空走廊', text: '夜里走过走廊，只有你自己的脚步声。窗边的椅子空着。', epitaph: '如果当时多问一句，这条走廊也许不会这么长。' }
      ]
    }
  ]
});
