const { createClient } = require('bedrock-protocol')

const client = createClient({
  host: 'play.garadez.com',
  port: 19221,
  username: 'Ryanzzafk'
})

function sleep(ms){
  return new Promise(r => setTimeout(r, ms))
}

client.on('join', async () => {
  console.log('Bot masuk server')

  let i = 0
  while (i < 30) {
    client.queue('text', {
      type: 'chat',
      needs_translation: false,
      source_name: client.username,
      message: '/tpa RyanzzPakeZ'
    })

    console.log('TPA dikirim', i + 1)
    i++
    await sleep(10000)
  }

  console.log('AFK mode aktif')

  while (true) {
    await sleep(60000)
  }
})
