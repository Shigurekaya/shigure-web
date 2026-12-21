/* CLANNAD */
(window.GalProtagonistData = window.GalProtagonistData || { stories: [] }).stories.push({
  id: 'clannad',
  seedKey: 'A',
  reveal: { title: '《CLANNAD》', note: 'Key 于 2004 年发售的作品。这次把视角交给了原作里的三位“她”。人物只用身份相称，剧情经过大幅删减与重新编写，与官方无关。' },
  traits: [
    { name: '有礼貌', desc: '' },
    { name: '嘴硬', desc: '' },
    { name: '认真', desc: '' },
    { name: '细心', desc: '' }
  ],
  heroines: [
    {
      id: 'nagisa',
      name: '想重开戏剧部的女生',
      intro: { setting: '四月，一座安静的小镇。樱花开得正好。', role: '你是高三的学生。' },
      events: [
        {
          id: 'n1',
          time: '四月 · 坡道',
          kind: '日常',
          text: '上学时间早过了，你站在坡道半路，小声念着喜欢的食物给自己打气。一个迟到的同级生从坡上走下来，停在你面前。',
          choices: [
            {
              text: '抬起头，把没念完的名字念完',
              note: '他愣了一下，忽然接上了那个名字。',
              set: { greeted: true }
            },
            {
              text: '低下头，假装看鞋尖',
              note: '你在心里把名字念完，勇气也多了一点。'
            },
            {
              text: '深吸一口气，继续往学校走',
              note: '坡道尽头，校门已经开了。',
              set: { greeted: true }
            }
          ]
        },
        {
          id: 'n2',
          time: '四月 · 旧校舍',
          kind: '日常',
          text: '放学后，你在旧校舍的空教室里画招募海报。迟到的同级生找了过来：这是要重开戏剧部？',
          choices: [
            {
              text: '点头，把海报拿给他看',
              note: '他看了很久：画得不错，就是字太小了。',
              set: { poster: true }
            },
            {
              text: '慌忙把海报藏到身后',
              note: '他没再追问，只说明天可以来看看。'
            },
            {
              text: '请他帮忙把海报贴高一点',
              note: '他说一个人贴太显眼，还是帮你扶稳了椅子。',
              set: { poster: true, opened: true }
            }
          ]
        },
        {
          id: 'n3',
          time: '四月 · 走廊',
          kind: '日常',
          text: '午休时，你抱着海报站在走廊上。海报角有点卷，你反复把它抚平。',
          choices: [
            {
              text: '把海报贴到公告栏最显眼的位置',
              note: '贴完后退两步，还是觉得字太小。',
              set: { hall: true }
            },
            {
              text: '请路过的学妹帮忙看看格式',
              note: '她说标题再大一点会更好。',
              set: { hall: true, care: true }
            },
            {
              text: '把海报往怀里收了收，决定晚上再改',
              note: '走廊又安静下来。',
              set: { hall: true }
            }
          ]
        },
        {
          id: 'n4',
          time: '四月 · 屋顶',
          kind: '日常',
          text: '傍晚，你在屋顶对着空椅子练台词。门被推开，有人抱着辞典进来，挑了挑眉。',
          choices: [
            {
              text: '有点慌，把台词本藏到身后',
              note: '她哼了一声，在栏杆边坐下，翻开了辞典。'
            },
            {
              text: '鼓起勇气，请她听听你的台词',
              note: '她合上辞典，挑出了几处毛病。',
              set: { roof: true, opened: true }
            },
            {
              text: '继续练，当作没被看见',
              note: '她听了一会儿，临走时说：这一段，再慢一点。',
              set: { roof: true }
            }
          ]
        },
        {
          id: 'n5',
          time: '五月 · 学生会室',
          kind: '日常',
          text: '戏剧部要重开，得先过学生会那一关。你站在学生会室门口，里面的谈话听上去不太顺利。',
          choices: [
            {
              text: '深吸一口气，自己推门进去递上申请',
              note: '你说了很久，出来时手心全是汗。',
              set: { office: true }
            },
            {
              text: '先把申请表格又检查了一遍',
              note: '改掉两处格式，才敢敲门。',
              set: { office: true, careful: true }
            },
            {
              text: '请刚认识的优等生帮忙看看错字',
              note: '有她在旁边挑错，表格一次就过了。',
              set: { office: true, care: true }
            }
          ]
        },
        {
          id: 'n6',
          time: '五月末 · 旧校舍',
          kind: '日常',
          text: '五月底，第一批新部员来了。第一次排练就要开始，他站在门边，手里拿着帮你画的海报。',
          choices: [
            {
              text: '问他以后还会不会来帮忙',
              note: '他把海报卷好，笑着说：明天见。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你还没有和他走近到能问这句话' }
            },
            {
              text: '朝他挥挥手，转身去招呼新部员',
              note: '他也挥挥手，没有马上走。',
              set: { stayed: true }
            },
            {
              text: '把台词本发下去，先带大家读一遍',
              note: '旧校舍里第一次响起整齐的声音。'
            }
          ]
        }
      ],
      endings: [
        { id: 'na_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '旧校舍的台词', text: '第一次排练结束，他还站在门边：明天几点开始？\n戏剧部的人还不多，可你已经不是一个人在张罗了。', epitaph: '故事没有讲完，但这个春天已经有人在等你。' },
        { id: 'na_corridor', kind: '收束', when: function (s) { return s.flags.stayed; }, title: '放学后的走廊', text: '排练后，他帮你把椅子搬回墙角。走到楼梯口，他说：明天见。', epitaph: '没问出口的话，被一句明天见轻轻接住了。' },
        { id: 'na_wind', kind: '收束', when: function (s) { return (s.flags.care || s.flags.roof); }, title: '同路的樱花', text: '排练结束后，你和帮忙看台词的人一起走下坡道。她走得快，又时不时停下来等你。', epitaph: '她不说软话，只是把脚步放慢了一点。' },
        { id: 'na_invite', kind: '收束', when: function (s) { return (s.flags.poster || s.flags.opened); }, title: '没说出口的邀请', text: '他常来旧校舍帮忙。你一直想说声谢谢，却总被排练打断。', epitaph: '他来得越来越勤，你的谢谢还没说出口。' },
        { id: 'na_alone', kind: '收束', when: function () { return true; }, title: '一个人的坡道', text: '放学后，你一个人走下坡道。樱花开始落了。\n你小声念着喜欢的食物，这一次，没有人停下来。', epitaph: '下一次有人经过时，也许可以先把头抬起来。' }
      ]
    },
    {
      id: 'tomoyo',
      name: '身手很好的学妹',
      intro: { setting: '四月，一座安静的小镇。樱花开得正好。', role: '你是刚转来的二年级生。' },
      events: [
        {
          id: 't1',
          time: '四月 · 上学路上',
          kind: '日常',
          text: '转学第三天的清晨，你在校门口撂倒了几个堵人的不良少年。迟到的学长叼着面包站在坡下，正好看见。',
          choices: [
            {
              text: '收起架势，让他别声张',
              note: '他举了举手里的面包，算是答应。',
              set: { greeted: true }
            },
            {
              text: '走进校门，当作没发生',
              note: '你听见他在身后小声嘀咕。'
            },
            {
              text: '把校门口的书包扶正，继续往里走',
              note: '风吹过樱花树，花瓣落了几片。',
              set: { greeted: true }
            }
          ]
        },
        {
          id: 't2',
          time: '四月 · 旧校舍',
          kind: '日常',
          text: '放学后，你路过旧校舍，看见一个女生踮着脚贴海报。海报上画着团子，贴得有点歪。',
          choices: [
            {
              text: '走过去：海报贴在角落，没人看得见',
              note: '她愣了一下，小声问那该贴在哪里。',
              set: { help: true }
            },
            {
              text: '站在一边，看她贴完',
              note: '她贴好后退后两步，自己也发现贴歪了。'
            },
            {
              text: '伸手帮她把海报扶正',
              note: '她小声道了谢，眼睛亮亮的。',
              set: { help: true, care: true }
            }
          ]
        },
        {
          id: 't3',
          time: '四月 · 走廊',
          kind: '日常',
          text: '午休时，迟到的学长被两个校外的不良堵在走廊拐角。你端着饮料经过，和他正好对上视线。',
          choices: [
            {
              text: '把饮料塞进他手里：别挡路',
              note: '那两人看了看你，识趣地让开了。',
              set: { stepped: true }
            },
            {
              text: '靠在墙边，看他自己应付',
              note: '他没吃亏，嘴上也没认输。'
            },
            {
              text: '问他到底管了什么闲事',
              note: '他说，戏剧部的海报被人撕了，他看不过去。',
              set: { stepped: true, opened: true },
              lock: { need: function (s) { return !!s.flags.greeted; }, why: '你还不清楚他在帮谁出头' }
            }
          ]
        },
        {
          id: 't4',
          time: '四月 · 屋顶',
          kind: '日常',
          text: '傍晚，屋顶上传来念台词的声音。上去一看，戏剧部的女生在练台词，旁边有人抱着辞典挑毛病。',
          choices: [
            {
              text: '敲敲栏杆，让她们小点声',
              note: '抱辞典的人瞪了你一眼，声音却真的小了。',
              set: { roof: true }
            },
            {
              text: '听了一会儿：那句念得太软',
              note: '女生吓了一跳，又小声重新念了一遍。',
              set: { roof: true }
            },
            {
              text: '把饮料递过去，请她们歇一口气',
              note: '辞典合上又打开，引经据典念了一大段。',
              set: { roof: true, care: true }
            }
          ]
        },
        {
          id: 't5',
          time: '五月 · 学生会室',
          kind: '日常',
          text: '你去学生会室帮忙整理资料，桌上堆着戏剧部重新递上来的申请。',
          choices: [
            {
              text: '一份份翻过去，把格式不对的挑出来',
              note: '改到最后，桌上只剩一杯凉掉的茶。',
              set: { office: true }
            },
            {
              text: '把申请交回，让戏剧部的人自己说明',
              note: '她说话很轻，却没有退缩。',
              set: { office: true, care: true }
            },
            {
              text: '把错字圈出来，贴一张便条',
              note: '便条写得很短：改完再送。',
              set: { office: true }
            }
          ]
        },
        {
          id: 't6',
          time: '五月末 · 旧校舍',
          kind: '日常',
          text: '五月底，戏剧部招到了新部员。你路过旧校舍，迟到的学长正蹲着修那扇关不严的窗。',
          choices: [
            {
              text: '问他以后是不是都在这儿了',
              note: '他回头笑了：只要海报还贴在那儿，我就来。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你们还没熟到能问这种话' }
            },
            {
              text: '递给他一把螺丝刀，催他快点',
              note: '他拍拍手上的灰，小跑过来。',
              set: { stayed: true }
            },
            {
              text: '靠在门边看他修完',
              note: '窗终于关严了。旧校舍安静了一点。'
            }
          ]
        }
      ],
      endings: [
        { id: 'to_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '后座上的风', text: '第一次排练结束，他问能不能一起走一段。你嘴上嫌麻烦，还是在校门口等了他。', epitaph: '你走得比平时慢了一点，他没发现。' },
        { id: 'to_shed', kind: '收束', when: function (s) { return s.flags.stayed; }, title: '走廊里的等待', text: '排练后，他总在走廊等你，顺手替你拎东西。你问他图什么，他说图个热闹。', epitaph: '有些人不声不响，就把你的放学路当成了他的。' },
        { id: 'to_lamp', kind: '收束', when: function (s) { return (s.flags.help || s.flags.care); }, title: '旧校舍的灯', text: '戏剧部的女生每天把旧校舍的灯留到最后。你偶尔路过，会停下来看一眼那扇亮着的窗。', epitaph: '你本来只是路过，后来会特意绕过来。' },
        { id: 'to_ride', kind: '收束', when: function (s) { return (s.flags.stepped || s.flags.opened); }, title: '没说出口的顺路', text: '你帮了他几回，每次都说只是顺手。他也习惯了，一有事就先来问你。', epitaph: '顺手顺了太多次，就有点不顺手了。' },
        { id: 'to_plain', kind: '收束', when: function () { return true; }, title: '一个人的校门', text: '这个春天，你还是一个人上学、一个人回家。校门口很安静，只有风吹过樱花树。', epitaph: '下一回，也许可以先把脚步停下。' }
      ]
    },
    {
      id: 'kyo',
      name: '抱着辞典的优等生',
      intro: { setting: '四月，一座安静的小镇。樱花开得正好。', role: '你是三年级的班长。' },
      events: [
        {
          id: 'k1',
          time: '四月 · 走廊',
          kind: '日常',
          text: '午休时，你抱着一摞辞典走过走廊，和迟到的同级生迎面撞上。辞典散了一地。',
          choices: [
            {
              text: '接过他捡起的辞典：下次看路',
              note: '他挠挠头，笑了。',
              set: { greeted: true }
            },
            {
              text: '自己把辞典码好，没理他',
              note: '他递来最后一本，被你一眼瞪了回去。'
            },
            {
              text: '低头看见地上的一张海报',
              note: '上面写着旧校舍戏剧部招人，字小得可怜。',
              set: { greeted: true }
            }
          ]
        },
        {
          id: 'k2',
          time: '四月 · 旧校舍',
          kind: '日常',
          text: '放学后，你路过旧校舍。迟到的同级生正帮一个女生贴海报，贴得有点歪。',
          choices: [
            {
              text: '叫住他们：贴在角落没人看得见',
              note: '他挑了挑眉：那你给指个好地方。',
              set: { help: true }
            },
            {
              text: '站在门口看了一会儿',
              note: '他做得比看上去认真。'
            },
            {
              text: '把海报扶正，替他们写上时间',
              note: '女生小声道了谢，眼睛亮亮的。',
              set: { help: true, care: true }
            }
          ]
        },
        {
          id: 'k3',
          time: '四月 · 走廊',
          kind: '日常',
          text: '第二天，你把那张海报工工整整地重抄了一份，贴在公告栏上。迟到的同级生站在前面看了半天。',
          choices: [
            {
              text: '别过脸：是那个女生拜托的',
              note: '他笑了：那你也算半个戏剧部的人了。',
              set: { poster: true }
            },
            {
              text: '抱紧辞典，径直走开',
              note: '身后传来他念海报上时间的声音。',
              set: { poster: true }
            },
            {
              text: '问他打算帮到哪一步',
              note: '他说帮到海报贴满为止。你问：那之后呢？他没答上来。',
              set: { poster: true, opened: true },
              lock: { need: function (s) { return !!s.flags.greeted; }, why: '你还不想让他知道你在想什么' }
            }
          ]
        },
        {
          id: 'k4',
          time: '四月 · 屋顶',
          kind: '日常',
          text: '傍晚，你去屋顶收辞典，看见戏剧部的女生正对着空椅子练台词。',
          choices: [
            {
              text: '放下辞典：正好缺个念旁白的',
              note: '她高兴地递来一页台词。',
              set: { roof: true, care: true }
            },
            {
              text: '指出她念错的一个音，纠正完才走',
              note: '你念了一遍示范，她认真记下了。'
            },
            {
              text: '坐下来，替她提词',
              note: '她松了口气，念得越来越顺。',
              set: { roof: true }
            }
          ]
        },
        {
          id: 'k5',
          time: '五月 · 学生会室',
          kind: '日常',
          text: '戏剧部重开要过学生会那一关。你抱着改好的申请材料站在门口。',
          choices: [
            {
              text: '走进去，把材料一份份摆上桌',
              note: '你一条条讲完，屋里没人挑得出错。',
              set: { office: true }
            },
            {
              text: '把材料再核对一遍页码',
              note: '页码对齐后，你才敲门。',
              set: { office: true, careful: true }
            },
            {
              text: '把材料交给戏剧部的女生，让她照着念',
              note: '她念得很慢，却一个字也没念错。',
              set: { office: true, care: true }
            }
          ]
        },
        {
          id: 'k6',
          time: '五月末 · 旧校舍',
          kind: '日常',
          text: '五月底，戏剧部招到了第一个新部员。你把整理好的台词本放在桌上，他正蹲着修窗。',
          choices: [
            {
              text: '问他以后还会不会来',
              note: '他停下手里的活：台词本都写到这儿了，当然来。',
              set: { stayed: true, asked: true },
              lock: { need: function (s) { return !!s.flags.opened; }, why: '你们还没熟到能问这句话' }
            },
            {
              text: '拍拍手，让大家集合',
              note: '他吓了一跳，笑着站了起来。',
              set: { stayed: true }
            },
            {
              text: '把辞典压在窗框上，先把风挡住',
              note: '窗暂时关住了。辞典的边角有点卷。'
            }
          ]
        }
      ],
      endings: [
        { id: 'ky_good', kind: '收束', when: function (s) { return s.flags.asked && s.flags.stayed; }, title: '修好的那扇窗', text: '排练结束后，你把辞典借给他压窗框。\n他说以后排练都来。你说辞典要还，他说那就每天来还一点。', epitaph: '一扇窗、一本辞典，和一句每天都来的话。' },
        { id: 'ky_page', kind: '收束', when: function (s) { return s.flags.stayed; }, title: '台词本的边角', text: '台词本被你翻得卷了边。他偶尔来问一个词，你讲着讲着，发现他已经记住了后面的句子。', epitaph: '你原本只是来挑错的。' },
        { id: 'ky_ride', kind: '收束', when: function (s) { return (s.flags.care || s.flags.roof); }, title: '放学路上的顺路', text: '帮忙看台词的人常问你要不要一起走一段。你嘴上说不用，脚步却慢了下来。', epitaph: '她没回头，声音顺着风飘过来。' },
        { id: 'ky_helped', kind: '收束', when: function (s) { return (s.flags.help || s.flags.opened); }, title: '没能问出口的下文', text: '海报贴满了走廊，戏剧部也上了正轨。你想问他之后还会不会留下，却始终没问。', epitaph: '有些下文，要有人先开口才写得出来。' },
        { id: 'ky_plain', kind: '收束', when: function () { return true; }, title: '抱着辞典的路', text: '这个春天，你还是一个人抱着辞典穿过走廊。旧校舍的海报被风吹起一角，你顺手按了回去。', epitaph: '你只是路过，没打算留下。' }
      ]
    }
  ]
});
