let fs = require('fs')

global.owner = ['2349125310881'] // Your number (NØBIEZ)
global.mods = [] 
global.prems = JSON.parse(fs.readFileSync('./src/premium.json'))

// APIs
global.APIs = { 
  nrtm: 'https://nurutomo.herokuapp.com',
  bg: 'http://bochil.ddns.net',
  xteam: 'https://api.xteam.xyz',
  melcanz: 'https://melcanz.com',
  lol: 'https://api.lolhuman.xyz',
  zahir: 'https://zahirr-web.herokuapp.com',
  zeks: 'https://api.zeks.xyz',
  pencarikode: 'https://pencarikode.xyz',
  LeysCoder: 'https://leyscoders-api.herokuapp.com'
}
global.APIKeys = { 
  'https://api.xteam.xyz': 'apivproject',
  'https://melcanz.com': 'elaina',
  'https://api.lolhuman.xyz': 'pkebgk8248jskrkfm',
  'https://zahirr-web.herokuapp.com': 'zahirgans',
  'https://api.zeks.xyz': 'apivinz',
  'https://pencarikode.xyz': 'pais',
  'https://leyscoders-api.herokuapp.com': 'dappakntlll'
}

// Sticker watermark
global.stiker_wait = 'Hold up, making ur sticker...'
global.packname = 'NØBIEZ BOT'
global.author = 'Justanoob Community'
global.namabot = 'NØBIEZ BOT'
global.fla = 'https://www6.flamingtext.com/net-fu/proxy_form.cgi?&imageoutput=true&script=sketch-name&doScale=true&scaleWidth=800&scaleHeight=500&fontsize=100&text='
global.wm = '© Justanoob • NØBIEZ'
global.media = 'https://telegra.ph/file/5d45a3d1e12726d98c5e4.jpg' // Replace with your logo link if you want

// Messages
global.wait = '_*Wait bro... processing...*_'
global.eror = '_*Server Error, try later*_'

global.dtu = 'WhatsApp Channel'
global.urlnya = "https://www.whatsapp.com/channel/0029VaVDqio60eBmVyvN1E3W" // your NØBIEZ channel

//============= callButtons =============//
global.dtc = 'ᴄᴀʟʟ ᴏᴡɴᴇʀ'
global.phn = '+2349125310881'

//============= Games ================//
global.benar = '_*Correct✅*_'
global.salah = '_*Wrong❌*_'
global.dikit = "Almost there, keep going 🔥"

// RPG system
global.multiplier = 42 // Lower = easier level up

global.rpg = {
  emoticon(string) {
    string = string.toLowerCase()
    let emot = {
      exp: '✉️',
      money: '💵',
      potion: '🥤',
      diamond: '💎',
      common: '📦',
      uncommon: '🎁',
      mythic: '🗳️',
      legendary: '🗃️',
      pet: '🎁',
      sampah: '🗑',
      armor: '🥼',
      sword: '⚔️',
      kayu: '🪵',
      batu: '🪨',
      string: '🕸️',
      kuda: '🐎',
      kucing: '🐈',
      anjing: '🐕',
      petFood: '🍖',
      gold: '👑',
      emerald: '💚'
    }
    let results = Object.keys(emot).map(v => [v, new RegExp(v, 'gi')]).filter(v => v[1].test(string))
    if (!results.length) return ''
    else return emot[results[0][0]]
  }
}

// Hot reload
let chalk = require('chalk')
let file = require.resolve(__filename)
fs.watchFile(file, () => {
  fs.unwatchFile(file)
  console.log(chalk.redBright("Update 'config.js'"))
  delete require.cache[file]
  require(file)
})
