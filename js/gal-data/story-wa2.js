/* WA2 */
(window.GalProtagonistData = window.GalProtagonistData || { stories: [] }).stories.push({
  id: 'wa2',
  seedKey: 'B',
  reveal: { title: '《WHITE ALBUM 2》', note: 'Leaf 自 2010 年起陆续发售的作品。这次把视角交给了原作里的两位“她”。人物只用身份相称，剧情经过大幅删减与重新编写，与官方无关。' },
  traits: [
    { name: '有礼貌', desc: '' },
    { name: '嘴硬', desc: '' },
    { name: '认真', desc: '' },
    { name: '细心', desc: '' }
  ],
  heroines: [
    {
      id: 'setsuna',
      name: '爱笑的同级生',
      intro: { setting: '秋天，一座冬天来得特别早的城市。学园祭还有不到一个月。', role: '你是高三的学生。' },
      events: [
        {
          id: 'se1',
          time: '学园祭前 · 屋顶',
          kind: '日常',
          text: '放学后，你在屋顶唱歌。唱到一半，楼下传来笨拙的吉他声。',
          choices: [
            {
              text: '伏在栏杆上，听他把这段弹完',
              note: '吉他弹错了两个音，又从头来了一遍。',
              set: { greeted: true }
            },
            {
              text: '不管楼下，把自己的歌唱完',
              note: '吉他声停了一拍，又跟了上来。'
            },
            {
              text: '把音量放低一点，免得被风吹散',
              note: '风很大，歌词有一半听不清。',
              set: { greeted: true }
            }
          ]
        },
        {
          id: 'se2',
          time: '学园祭前 · 邀请',
          kind: '日常',
          text: '第二天，弹吉他的同级生在教学楼门口叫住你，问你愿不愿意在学园祭上唱一首歌。',
          choices: [
            {
              text: '笑着说，你早就知道他会来',
              note: '他愣了一下：那我算是被你听见了。',
              set: { invite: true }
            },
            {
              text: '装作考虑一下：看你表现',
              note: '他认真点头：那我先把伴奏练好。'
            },
            {
              text: '问他缺不缺人',
              note: '他挠挠头：钢琴那边，还没人肯来。',
              set: { invite: true, opened: true }
            }
          ]
        },
        {
          id: 'se3',
          time: '学园祭前 · 走廊',
          kind: '日常',
          text: '走廊上，你遇见抱着乐谱的沉默的同级生。你知道她钢琴弹得极好，也知道她从不和人同台。',
          choices: [
            {
              text: '笑着打招呼：昨天听见你的琴声了',
              note: '她别开脸：那是顺手弹的。',
              set: { kazusa: true }
            },
            {
              text: '侧身让她先过',
              note: '她走过去几步，又回头看了你一眼。'
            },
            {
              text: '追上去，说想请她帮忙伴奏',
              note: '她沉默了很久：让我想想。',
              set: { kazusa: true, opened: true },
              lock: { need: function (s) { return !!s.flags.invite; }, why: '你们还没熟到能开口请人' }
            }
          ]
        },
        {
          id: 'se4',
          time: '学园祭前 · 练习',
          kind: '日常',
          text: '放学后，你一个人在音乐室练歌，一直练到很晚。隔壁的钢琴声停了又起。',
          choices: [
            {
              text: '停下来，听听隔壁的琴声',
              note: '琴声很稳，你跟着轻轻哼了起来。',
              set: { practice: true }
            },
            {
              text: '对着乐谱，琢磨这一句该怎么换气',
              note: '试了好几遍，总算顺了。',
              set: { practice: true }
            },
            {
              text: '把副歌又从头唱了一遍',
              note: '歌声刚落，隔壁的钢琴忽然停了。',
              set: { practice: true, soft: true }
            }
          ]
        },
        {
          id: 'se5',
          time: '学园祭前 · 合奏',
          kind: '日常',
          text: '沉默的同级生始终不肯过来。吉他手提议，那就一遍遍合奏，故意弹给隔壁听。',
          choices: [
            {
              text: '陪他一直弹到手指发疼',
              note: '弹了很久，隔壁的门还是关着。',
              set: { together: true }
            },
            {
              text: '停下来，去敲隔壁的门',
              note: '门后没有回应。过了很久，钢琴声又响了起来。',
              set: { together: true }
            },
            {
              text: '买两杯热饮，一杯留下，一杯放在隔壁门口',
              note: '第二天，门口的空杯子不见了。',
              set: { together: true, care: true }
            }
          ]
        },
        {
          id: 'se6',
          time: '学园祭前夜',
          kind: '日常',
          text: '学园祭前一晚，最后一次合奏结束了。你看着谱架上的曲目，心里一直放着另一首歌。',
          choices: [
            {
              text: '把那首歌的谱子拿出来，开口唱了一段',
              note: '唱完，屋里安静了一会儿。吉他手调了调弦：你唱什么，我都跟着。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你还没想好要不要把这首歌唱出来' }
            },
            {
              text: '摇摇头，说还是按原定曲目来',
              note: '他松了口气：稳一点也好。',
              set: { stayed: true }
            },
            {
              text: '把那首歌又收回包里，明天再说',
              note: '拉链拉上了，那首歌还是没有唱出来。',
              set: { kept: true }
            }
          ]
        }
      ],
      endings: [
        { id: 'se_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '屋顶上的那首歌', text: '你唱了那首自己的歌，吉他声跟得很轻。\n唱完，他愣了很久：这首歌，你以前没唱给我听过。', epitaph: '有些歌不是唱给台下听的。' },
        { id: 'se_fest', kind: '收束', when: function (s) { return s.flags.stayed; }, title: '还没到的学园祭', text: '彩排结束时已经很晚。他把吉他装进琴包：明天早点来。\n你点点头。学园祭还没到。', epitaph: '故事停在这里，后面的事还没写。' },
        { id: 'se_piano', kind: '收束', when: function (s) { return (s.flags.kazusa || s.flags.care); }, title: '隔壁的钢琴', text: '沉默的同级生终于肯留下来合奏，琴声稳稳托着你的歌。\n散场时，她小声说：你唱歌的样子，和平时不太一样。', epitaph: '她话不多，却把每一句都听进去了。' },
        { id: 'se_song', kind: '收束', when: function (s) { return (s.flags.invite || s.flags.opened); }, title: '没说出口的那一首', text: '那首想唱给他听的歌，一直压在谱子最下面。\n学园祭前一夜，你还是把它收进了琴包。', epitaph: '歌写好了，只是还没唱出来。' },
        { id: 'se_plain', kind: '收束', when: function () { return true; }, title: '一个人的屋顶', text: '学园祭快到了，演出还是没凑齐人。放学后，你一个人在屋顶唱完了一首歌。\n这一次，楼下没有吉他声。', epitaph: '风很大，歌声只有自己听见。' }
      ]
    },
    {
      id: 'kazusa',
      name: '沉默寡言的同级生',
      intro: { setting: '秋天，一座冬天来得特别早的城市。学园祭还有不到一个月。', role: '你是高三的学生。' },
      events: [
        {
          id: 'ka1',
          time: '学园祭前 · 隔壁',
          kind: '日常',
          text: '你在旧音乐室练琴，隔壁忽然传来吉他声，弹的是一首旧曲子，错了好几个音。',
          choices: [
            {
              text: '顺着他的调子接下去',
              note: '吉他声停了一拍，然后弹得更认真了。',
              set: { greeted: true }
            },
            {
              text: '停下手指，等隔壁弹完',
              note: '曲子被弹得七零八落，却没有人放弃。'
            },
            {
              text: '把门关严一点，继续自己的练习',
              note: '琴键还是有点凉。',
              set: { greeted: true }
            }
          ]
        },
        {
          id: 'ka2',
          time: '学园祭前 · 邀请',
          kind: '日常',
          text: '第二天，吉他手敲开音乐室的门，说同好会缺一个伴奏，问你愿不愿意帮忙。',
          choices: [
            {
              text: '嘴上拒绝，却问他要弹哪一首',
              note: '他说了曲名。你哼了一声：这首太难了。',
              set: { invite: true }
            },
            {
              text: '说那只是碰巧，让他回去',
              note: '他没走，站在门口把曲子又哼了一遍。'
            },
            {
              text: '把门开得大一点，让他把谱子放下',
              note: '谱子放在琴架上，你没有立刻看。',
              set: { invite: true, opened: true }
            }
          ]
        },
        {
          id: 'ka3',
          time: '学园祭前 · 走廊',
          kind: '日常',
          text: '傍晚，爱笑的同级生在走廊叫住你，笑着问你，每天一个人待在音乐室，不闷吗？',
          choices: [
            {
              text: '说这里没你的事，让她让开',
              note: '她没生气：那我明天再来问。',
              set: { setsuna: true }
            },
            {
              text: '低头绕开她，回去继续练琴',
              note: '身后传来她轻轻叹气的声音。',
              set: { setsuna: true }
            },
            {
              text: '停住脚步：一个人，挺好的',
              note: '她看着你，轻声说：可你弹琴的时候，好像不是这样。',
              set: { setsuna: true, opened: true },
              lock: { need: function (s) { return !!s.flags.invite; }, why: '你还不习惯把心里话说出来' }
            }
          ]
        },
        {
          id: 'ka4',
          time: '学园祭前 · 音乐室',
          kind: '日常',
          text: '夜里，音乐室只剩你一个人。门被轻轻敲了两下，爱笑的同级生拎着两罐热饮站在外面。',
          choices: [
            {
              text: '让她进来，把热饮放在钢琴盖上',
              note: '她没多说话，只是跟着琴声轻轻哼了起来。',
              set: { drink: true, care: true }
            },
            {
              text: '隔着门说谢谢，没有开门',
              note: '她在门外站了一会儿，脚步声才远去。'
            },
            {
              text: '打开门，请她坐到窗边听你弹完',
              note: '你弹得很慢，她一直听到最后一个音。',
              set: { drink: true, soft: true }
            }
          ]
        },
        {
          id: 'ka5',
          time: '学园祭前 · 音乐室',
          kind: '日常',
          text: '第二天，隔壁传来她的歌声，同一首歌一遍遍地唱，像是故意唱给你听。她隔着墙喊：你什么时候才肯出来？',
          choices: [
            {
              text: '拉开门：你太吵了',
              note: '开门的一瞬间，歌声停了。她站在那儿，笑着看你。',
              set: { song: true }
            },
            {
              text: '把琴声弹得更响，盖过她',
              note: '隔壁安静了一瞬，然后她笑出了声。',
              set: { song: true }
            },
            {
              text: '把一张写了几句建议的纸从门缝下塞过去',
              note: '门外传来一声“原来是这样”，接着她又唱了一遍。',
              set: { song: true, care: true }
            }
          ]
        },
        {
          id: 'ka6',
          time: '学园祭前夜',
          kind: '日常',
          text: '学园祭前一晚，你终于坐进了他们的音乐室。她站在谱架前回头问：可以开始了吗？',
          choices: [
            {
              text: '把手放上琴键：这首由我来起头',
              note: '你弹下第一个音，吉他停了半拍，跟了上来。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你还没准备好让人听见你真正想弹的东西' }
            },
            {
              text: '点点头，等吉他先响',
              note: '吉他声先起，钢琴稳稳接在后面。',
              set: { stayed: true }
            },
            {
              text: '合上琴盖，说今天先到这里',
              note: '屋里安静下来。你起身，先离开了音乐室。'
            }
          ]
        }
      ],
      endings: [
        { id: 'ka_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '没弹完的那首曲子', text: '你弹下第一个音时，他们都在等。弹到副歌，你第一次没有看谱子。\n散场时，他问你明天还能不能来。你说：看你们表现。', epitaph: '隔壁的琴声，终于搬到了同一间屋子里。' },
        { id: 'ka_wall', kind: '收束', when: function (s) { return s.flags.stayed; }, title: '隔着一堵墙', text: '合到最后一个音，谁也没有说以后。\n隔壁那间音乐室，你大概还是一个人用。', epitaph: '墙还在，琴声已经先过去了。' },
        { id: 'ka_room', kind: '收束', when: function (s) { return (s.flags.drink || s.flags.care); }, title: '三个人的音乐室', text: '她把谱子摊在钢琴上：这首歌以后就归我们三个了。\n夜里离开时，音乐室的灯比平时暖。', epitaph: '你本来只想一个人弹琴。' },
        { id: 'ka_keep', kind: '收束', when: function (s) { return (s.flags.invite || s.flags.opened); }, title: '没说出口的拒绝', text: '你嘴上一直没松口，每天放学却还是会走进音乐室。他也习惯了，总给你留着窗边的位置。', epitaph: '拒绝了很多次，琴还是一起弹了。' },
        { id: 'ka_plain', kind: '收束', when: function () { return true; }, title: '独自练习的音乐室', text: '学园祭快到了，你没有答应任何人。隔壁的吉他声还在，只是不再有人来敲门。', epitaph: '弹得再熟，也没有人听见。' }
      ]
    }
  ]
});
