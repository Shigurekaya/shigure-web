/* ATRI */
(window.GalProtagonistData = window.GalProtagonistData || { stories: [] }).stories.push({
  id: 'atri',
  seedKey: 'H',
  reveal: { title: '《ATRI -My Dear Moments-》', note: 'ANIPLEX.EXE 与 Frontwing 于 2020 年发售的作品。这次把视角交给了原作的女主角。人物只用身份相称，剧情经过大幅删减与重新编写，与官方无关。' },
  traits: [
    { name: '有礼貌', desc: '' },
    { name: '嘴硬', desc: '' },
    { name: '认真', desc: '' },
    { name: '细心', desc: '' }
  ],
  heroines: [
    {
      id: 'atri',
      name: '海底醒来的同伴',
      intro: { setting: '海平面上升之后，旧日的城市都沉入了水下。', role: '你刚从海底醒来。' },
      events: [
        {
          id: 'at1',
          time: '打捞 · 海底',
          kind: '日常',
          text: '黑暗中，舱门打开了。一个年轻的打捞人探进身来，看见你，愣住了。',
          choices: [
            {
              text: '安静地听他解释',
              note: '他说世界被海水淹了。你望着海面透下的光：原来变成了这样。',
              set: { greeted: true }
            },
            {
              text: '先打量他，再慢慢坐起身',
              note: '他有些不好意思，把手电挪到一边。',
              set: { greeted: true }
            },
            {
              text: '问他，是不是他把你叫醒的',
              note: '他挠挠头：只是碰巧捞到了这只舱。',
              set: { greeted: true, opened: true }
            }
          ]
        },
        {
          id: 'at2',
          time: '船上 · 第一天',
          kind: '日常',
          text: '回到船上，你才知道自己不是人类。你总说自己是高性能的，一个人收拾船舱，却差点把锅烧糊。',
          choices: [
            {
              text: '不服气地挺起胸：下次一定能做好',
              note: '锅底黑了一块，你悄悄把它翻了过去。',
              set: { cook: true }
            },
            {
              text: '低头看着烧糊的锅，有点泄气',
              note: '你把锅洗了三遍，还是有点糊味。',
              set: { cook: true }
            },
            {
              text: '翻出船上留下的旧资料，一个人看起来',
              note: '纸页泛黄，你一个字一个字地读。',
              set: { cook: true, learn: true }
            }
          ]
        },
        {
          id: 'at3',
          time: '港口 · 讨债',
          kind: '日常',
          text: '港口有人来到船上，打量着你，说把你卖掉正好抵债。',
          choices: [
            {
              text: '躲到打捞人身后，抓紧他的衣角',
              note: '他平静地说：她不卖。',
              set: { debt: true }
            },
            {
              text: '鼓起勇气：我是高性能的，能干活',
              note: '来人笑了：高性能的能干什么？',
              set: { debt: true, opened: true }
            },
            {
              text: '把船舱又整理了一遍，证明自己有用',
              note: '工具摆得整整齐齐，锅却还是有点糊味。',
              set: { debt: true }
            }
          ]
        },
        {
          id: 'at4',
          time: '船上 · 约定',
          kind: '日常',
          text: '讨债的人走后，打捞人问你愿不愿意留下来。你说，想留到弄明白主人留下的最后一道命令——给你四十五天。',
          choices: [
            {
              text: '用力点头，约好一起过这四十五天',
              note: '你说高性能的自己一定派得上用场。他笑着嗯了一声。',
              set: { accepted: true }
            },
            {
              text: '小声问，这四十五天能帮他做什么',
              note: '他想了想：先学会把饭煮熟吧。',
              set: { accepted: true, soft: true }
            },
            {
              text: '先替他把散落的工具收好',
              note: '他说：就从这里开始。'
            }
          ]
        },
        {
          id: 'at5',
          time: '小镇 · 学校',
          kind: '日常',
          text: '学校有一半泡在水里，教室却还亮着灯。你第一次坐进教室，听得比谁都认真。',
          choices: [
            {
              text: '坐得笔直，一字不漏地记下来',
              note: '笔记本很快写满了一页。',
              set: { school: true }
            },
            {
              text: '下课后，兴奋地回想今天学到的东西',
              note: '原来外面的世界，还有这么多不知道的事。',
              set: { school: true, learn: true }
            },
            {
              text: '留下来，帮学校修坏掉的设备',
              note: '你递错了好几次工具，却一直没有走开。'
            }
          ]
        },
        {
          id: 'at6',
          time: '港口 · 期限前夜',
          kind: '日常',
          text: '四十五天快到了。有人传话，说明天就来接人。他站在船舷边，没有说话。',
          choices: [
            {
              text: '走到他面前：不管期限怎样，我想留下来',
              note: '他很轻地说：那就一起去。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你还没想好要怎么开口' }
            },
            {
              text: '把自己的东西一样样收好',
              note: '他在舱门口看了一会儿：还没到那一天。',
              set: { stayed: true }
            },
            {
              text: '夜里把锅又洗了一遍',
              note: '洗到最后，船舱里只剩水声。'
            }
          ]
        }
      ],
      endings: [
        { id: 'at_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '回去的小船上', text: '放学后，你们沿着水边走回船上。你忽然问：我有帮上你的忙吗？\n记忆还没有回来，船舱里却不再只有他一个人。', epitaph: '答案还没有找到，陪伴却已经开始了。' },
        { id: 'at_light', kind: '收束', when: function (s) { return s.flags.stayed; }, title: '船舱里的灯光', text: '夜里，你递给他一杯热饮，味道有点奇怪。\n你为什么会沉睡在海底，你们打算慢慢去找。', epitaph: '这段日子，停在四十五天刚刚开始的时候。' },
        { id: 'at_school', kind: '收束', when: function (s) { return (s.flags.school || s.flags.learn); }, title: '教室里的笔记', text: '笔记本又写满了一页。泡在水里的学校，成了你最认真的地方。', epitaph: '高性能的，连听课都很认真。' },
        { id: 'at_unasked', kind: '收束', when: function (s) { return (s.flags.accepted || s.flags.opened); }, title: '还没问出口的事', text: '夜里的船舱很安静。你们一起过了几天，却还没说到彼此真正在意的事。', epitaph: '同在一条船上，距离却还隔着一步。' },
        { id: 'at_plain', kind: '收束', when: function () { return true; }, title: '安静的船舱', text: '夜里，船舱又安静下来。你早早休眠了，他一个人检查着打捞工具。', epitaph: '如果当时能多听他说几句话就好了。' }
      ]
    }
  ]
});
