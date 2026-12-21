/* LOOPERS */
(window.GalProtagonistData = window.GalProtagonistData || { stories: [] }).stories.push({
  id: 'loopers',
  seedKey: 'L',
  reveal: { title: '《LOOPERS》', note: 'Key 于 2021 年发售的 Kinetic Novel。这次把视角交给了原作的女主角。人物只用身份相称，剧情经过大幅删减与重新编写，与官方无关。' },
  traits: [
    { name: '有礼貌', desc: '' },
    { name: '嘴硬', desc: '' },
    { name: '认真', desc: '' },
    { name: '细心', desc: '' }
  ],
  heroines: [
    {
      id: 'mia',
      name: '早已习惯这一天的少女',
      intro: { setting: '八月一日前后的暑假。夜里的公园里，有人在找藏好的东西。', role: '你是早就习惯这一天的少女。' },
      events: [
        {
          id: 'mi1',
          time: '八月一日 · 凌晨',
          kind: '日常',
          text: '夜里，几个学生按着手机地图在公园里找东西。跑得最起劲的高一学生，差点撞上一团光影。',
          choices: [
            {
              text: '轻轻吹声口哨，引开他的注意',
              note: '他抬头张望时，那团光影已经散开了。',
              set: { greeted: true }
            },
            {
              text: '站在暗处，看他们还能找到什么',
              note: '他们找到三个标记，又为下一个吵了起来。'
            },
            {
              text: '把光影拨得更远一点',
              note: '公园重新安静下来。',
              set: { greeted: true }
            }
          ]
        },
        {
          id: 'mi2',
          time: '清晨 · 循环',
          kind: '日常',
          text: '天亮了，又回到凌晨。高一学生发现日期回到了八月一日。和他一起出门的朋友忽然倒下，怎么叫都不醒。',
          choices: [
            {
              text: '走过去，在他耳边说：欢迎来到重复的一天',
              note: '他猛地回头：你是谁？你说：一个早就习惯今天的人。',
              set: { loop: true, opened: true }
            },
            {
              text: '站在远处，等他自己冷静',
              note: '他把能记住的事，一件件写在纸上。',
              set: { loop: true }
            },
            {
              text: '看向倒下的朋友，轻轻叹了口气',
              note: '她呼吸很浅，像只是睡着了。',
              set: { loop: true, care: true }
            }
          ]
        },
        {
          id: 'mi3',
          time: '同一天 · 公园入口',
          kind: '日常',
          text: '你在公园入口找到他，告诉他：这里还有其他人被困在同一天，意志被磨空的人就会倒下。',
          choices: [
            {
              text: '问他要不要加入你们',
              note: '他没马上答应，先问：倒下的人还能醒吗？',
              set: { invited: true }
            },
            {
              text: '不催他，让他把问题问完',
              note: '他问了很多，你一个个答了。'
            },
            {
              text: '先考考他：在循环里，最不该做的是什么',
              note: '他想了很久：最不该把今天当成最后一天。你笑了。',
              set: { invited: true, opened: true },
              lock: { need: function (s) { return !!s.flags.greeted; }, why: '你还不确定他会不会认真听' }
            }
          ]
        },
        {
          id: 'mi4',
          time: '循环里 · 挑战',
          kind: '日常',
          text: '被困的人渐渐没了精神。你摊开一张画满标记的地图，想设计一场寻找挑战，让大家都动起来。',
          choices: [
            {
              text: '指着地图最偏的一处，留给最难找的人',
              note: '有人抱怨了一句，还是把线索藏得最刁钻。',
              set: { challenge: true }
            },
            {
              text: '在地图背面，写下这次挑战的规则',
              note: '规则写了三条，你又添了一条。',
              set: { challenge: true }
            },
            {
              text: '自己先去藏两条线索',
              note: '藏完回来，手心全是土。',
              set: { challenge: true, care: true }
            }
          ]
        },
        {
          id: 'mi5',
          time: '循环里 · 守候',
          kind: '日常',
          text: '有人守在倒下的朋友身边，一遍遍讲她们以前的事。你站在不远处，静静听着。',
          choices: [
            {
              text: '走过去，告诉她：只要还有人守着，也许会醒',
              note: '她抬起头，眼睛红红的，点了点头。',
              set: { watch: true }
            },
            {
              text: '去买些水和吃的，送给守夜的她',
              note: '你回来时，倒下的朋友手指动了一下。',
              set: { watch: true, care: true }
            },
            {
              text: '把循环的规则又讲了一遍，让她记牢',
              note: '她听得很认真，还用手机记了下来。'
            }
          ]
        },
        {
          id: 'mi6',
          time: '循环里 · 傍晚',
          kind: '日常',
          text: '同一天的傍晚又来了一次。高一学生从便利店那边跑来，手里举着两瓶水。',
          choices: [
            {
              text: '问他：如果永远停在这一天，算不算幸福',
              note: '他擦了擦汗：幸福也好，但我还是想看见明天。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你还没准备好说出明天的打算' }
            },
            {
              text: '接过水：那就别浪费每一次重复',
              note: '他用力点头，把另一瓶塞进你手里。',
              set: { stayed: true }
            },
            {
              text: '把记号塞进他手里，让他去交给守夜的人',
              note: '他攥着记号，回头看了你一眼。'
            }
          ]
        }
      ],
      endings: [
        { id: 'mi_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '长椅旁的傍晚', text: '又一个傍晚，你把一枚小记号塞进他手里：在出口出现之前，记得还有人等你一起去找。', epitaph: '重复的日子里，你把新的记号交到了他手上。' },
        { id: 'mi_tomorrow', kind: '收束', when: function (s) { return s.flags.stayed; }, title: '明天的风', text: '他每天傍晚都来长椅旁，讲今天找到了几个标记。\n他说出口出现那天，要第一个告诉你。', epitaph: '出口还没来，明天已经有人先约好了。' },
        { id: 'mi_wake', kind: '收束', when: function (s) { return (s.flags.watch || s.flags.care); }, title: '醒来的瞬间', text: '倒下的朋友睁开眼，第一句是问现在几点。\n她看着周围的表情，轻声说：那就再讲一遍给我听吧。', epitaph: '有人从沉睡里回来，循环就不再只是惩罚。' },
        { id: 'mi_exit', kind: '收束', when: function (s) { return (s.flags.invited || s.flags.opened); }, title: '还没出现的出口', text: '日子仍在同一天里打转。他们找到了你，也学会了在重复里找事做。\n出口还没有出现。', epitaph: '循环还在继续，离开的那一步还没有到来。' },
        { id: 'mi_plain', kind: '收束', when: function () { return true; }, title: '空掉的公园', text: '又一个清晨，公园里只剩你一个人。长椅还是湿的，没有人再回应你。', epitaph: '如果当时多拉一个人一把，这一天也许不会这么空。' }
      ]
    }
  ]
});
