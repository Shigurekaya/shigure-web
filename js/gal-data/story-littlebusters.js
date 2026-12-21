/* LB */
(window.GalProtagonistData = window.GalProtagonistData || { stories: [] }).stories.push({
  id: 'littlebusters',
  seedKey: 'F',
  reveal: { title: '《Little Busters!》', note: 'Key 于 2007 年发售的作品。这次把视角交给了原作的女主角之一。人物只用身份相称，剧情经过大幅删减与重新编写，与官方无关。' },
  traits: [
    { name: '有礼貌', desc: '' },
    { name: '嘴硬', desc: '' },
    { name: '认真', desc: '' },
    { name: '细心', desc: '' }
  ],
  heroines: [
    {
      id: 'rin',
      name: '抱着猫的女生',
      intro: { setting: '春天，一所学园。', role: '你是学园里的学生。' },
      events: [
        {
          id: 'lb1',
          time: '学园 · 走廊尽头',
          kind: '日常',
          text: '午休时，你蹲在走廊尽头，把便当里的鱼分给一只瘦小的猫。一起长大的同级生走过来，在你旁边停住了。',
          choices: [
            {
              text: '往旁边挪了挪，让猫能看见他',
              note: '猫抬头看了他一眼，没有跑。他慢慢蹲了下来。',
              set: { greeted: true }
            },
            {
              text: '低着头，继续撕鱼',
              note: '他站了一会儿，轻手轻脚地走开了。'
            },
            {
              text: '把鱼分得更碎一点',
              note: '猫吃得很专心。',
              set: { greeted: true }
            }
          ]
        },
        {
          id: 'lb2',
          time: '学园 · 空地',
          kind: '日常',
          text: '放学后的空地上很吵。有人在教打球，旁边有人起哄。你抱着猫站在远处看。',
          choices: [
            {
              text: '走近一点，看看练习',
              note: '球飞来飞去，猫在你怀里竖起了耳朵。',
              set: { watch: true }
            },
            {
              text: '转身离开，去安静的地方',
              note: '身后的喊声渐渐远了。',
              set: { watch: true }
            },
            {
              text: '把猫抱紧一点，免得被球吓到',
              note: '猫在怀里蹭了蹭。',
              set: { watch: true }
            }
          ]
        },
        {
          id: 'lb3',
          time: '学园 · 走廊',
          kind: '日常',
          text: '第二天午休，他拎着一小袋东西过来，说昨天看猫太瘦，问能不能一起喂。',
          choices: [
            {
              text: '点点头，把装鱼的盖子推给他',
              note: '猫凑过去闻了闻，当着他的面吃了起来。',
              set: { fed: true }
            },
            {
              text: '抱紧猫，小声说它怕生',
              note: '他把袋子放下，退开了两步。'
            },
            {
              text: '问他，是不是被别人逼着来的',
              note: '他想了想：一开始是，现在想自己来。',
              set: { fed: true, opened: true },
              lock: { need: function (s) { return !!s.flags.greeted; }, why: '你不知道他是不是只有三分钟热度' }
            }
          ]
        },
        {
          id: 'lb4',
          time: '夜 · 旧仓库',
          kind: '日常',
          text: '夜里，大家被叫到旧仓库，墙上贴出赛程，说月底要打一场像样的比赛。',
          choices: [
            {
              text: '在角落坐下，抱着猫听大家商量',
              note: '有人看见你，笑着朝你挥了挥手。'
            },
            {
              text: '把猫放在旧收音机上，问大家听不听歌',
              note: '收音机沙沙地响，谁也没调出声音。',
              set: { base: true }
            },
            {
              text: '按平赛程纸：这场比赛，我想看',
              note: '旁边的人拍了下手：这才像话。',
              set: { base: true, opened: true }
            }
          ]
        },
        {
          id: 'lb5',
          time: '周末 · 练习赛',
          kind: '日常',
          text: '周末的比赛到了最后一局。他站上打者席，手心里全是汗。你抱着猫站在场边。',
          choices: [
            {
              text: '盯着他的手，比他自己还紧张',
              note: '球飞出去时，他回头第一个看你。',
              set: { game: true }
            },
            {
              text: '把猫交给旁边的人，走到场边',
              note: '猫在别人怀里也不闹。',
              set: { game: true }
            },
            {
              text: '回头帮大家提水桶',
              note: '有人说：你还是老样子，嘴上不管，手上没停。',
              set: { game: true, care: true }
            }
          ]
        },
        {
          id: 'lb6',
          time: '傍晚 · 旧仓库',
          kind: '日常',
          text: '比赛结束后，大家回到旧仓库。他把旧收音机擦干净，放在你面前。',
          choices: [
            {
              text: '说：下次，也一起打吧',
              note: '他愣了一下，笑着说好。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你还没准备好让他靠近' }
            },
            {
              text: '把猫放到他膝盖上：它好像不怕你了',
              note: '他整个人僵住，连呼吸都放轻了。',
              set: { stayed: true }
            },
            {
              text: '让大家把下一场的打算写下来',
              note: '笔被递到你手里：这次该你写了。'
            }
          ]
        }
      ],
      endings: [
        { id: 'ri_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '走廊尽头的猫', text: '午休时，他抱着猫在走廊尽头等你，说谢谢你那天没有走开。\n你们一起蹲在墙边，看猫吃完最后一点鱼。', epitaph: '有些关系是从一只猫开始的，谁也没有说破。' },
        { id: 'ri_radio', kind: '收束', when: function (s) { return s.flags.stayed; }, title: '旧收音机', text: '修好的旧收音机偶尔能收到模糊的电台。他每天放学都来调一会儿，你抱着猫坐在旁边听。', epitaph: '听不清也没关系，旁边有人一起听。' },
        { id: 'ri_base', kind: '收束', when: function (s) { return (s.flags.base || s.flags.care); }, title: '秘密基地的灯', text: '墙上又贴了一张白纸，说要写下一次比赛的打算。他把笔递给你：这次该你写了。', epitaph: '有些日子不需要结局，只要明天还能在这里碰头。' },
        { id: 'ri_food', kind: '收束', when: function (s) { return (s.flags.fed || s.flags.opened); }, title: '没喂完的那袋猫粮', text: '他每天午休都拎着猫粮来，猫却还是先蹭你的裤脚。他也不恼，蹲在旁边等着。', epitaph: '猫还没完全认他，你的便当已经多带了一份。' },
        { id: 'ri_plain', kind: '收束', when: function () { return true; }, title: '一个人的走廊尽头', text: '午休时，走廊尽头还是只有你和猫。旧仓库那边传来笑声，你没有过去。', epitaph: '有人来过，只是你还没有走过去。' }
      ]
    }
  ]
});
