import autocannon from 'autocannon'

const instance = autocannon({
    url: 'http://localhost:3000/reserve',
    connections: 500,
    duration: 10,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    setupClient(client) {
        client.setBody(JSON.stringify({
            user_id: crypto.randomUUID(),
            seat_id: 'A100',
        }))
    },
})

autocannon.track(instance)

instance.on('done', (results) => {
    console.log('---Results---')
    console.log('2xx:', results['2xx'])
    console.log('non-2xx:', results.non2xx)
    console.log('errors', results.errors)
    console.log(results.statusCodeStats)
})