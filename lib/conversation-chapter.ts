import type { Locale } from './i18n/dictionaries'

const companion = {
  kr: {
    description: '말하고, 생각하고, 스스로 움직이는<br>똑똑한 고양이 친구!',
    lines: [
      '리티야, 친구 데려왔어!',
      '안녕, 반가워!',
      '그럼 이제 셋이서 놀자!',
    ],
  },
  en: {
    description: 'A clever cat who talks, thinks<br>and acts on their own!',
    lines: [
      'Ritty, look who’s here!',
      'Hi! Nice to meet you!',
      'Now we can all play together!',
    ],
  },
  ja: {
    description: 'おしゃべりして、自分で考えて行動する<br>かしこい猫の友だち！',
    lines: [
      'リティ、友だちを連れてきたよ！',
      'やあ、はじめまして！',
      'じゃあ、３人で遊ぼうよ！',
    ],
  },
  'zh-tw': {
    description: '會聊天、會思考，還會自己採取行動的<br>聰明貓咪朋友！',
    lines: [
      'Ritty，我帶朋友來啦！',
      '嗨，很高興認識你！',
      '那我們三個一起玩吧！',
    ],
  },
}

export function conversationChapter(locale: Locale) {
  const { description, lines } = companion[locale]
  // The dialogue ends before the cats run across the garden.
  const timings = [[0.55, 3.35], [3.35, 6], [6, 8.8]]
  const captions = lines.map((text, index) =>
    `<span data-start="${timings[index][0]}" data-end="${timings[index][1]}" hidden>${text}</span>`
  ).join('')
  return `<section class="cat-world companion" id="meet-ritty" aria-labelledby="meet-ritty-title">
    <video id="companion-clip" class="scene-clip" aria-labelledby="meet-ritty-title" aria-describedby="companion-caption" muted loop playsinline preload="none" poster="/ritty/videos/friends.webp" src="/ritty/videos/friends.mp4"></video>
    <button class="glass clip-toggle" type="button" aria-controls="companion-clip" aria-label="배경 움직임 재생하기">▷</button>
    <div class="cat-world-heading companion-copy"><p class="eyebrow">AI COMPANION</p>
      <h2 id="meet-ritty-title">귀여운 고양이들과<br>함께하는 <em>힐링 라이프</em></h2>
      <p class="companion-description">${description}</p>
    </div>
    <div id="companion-caption" class="companion-caption">${captions}</div>
  </section>`
}
