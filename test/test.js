const autocannon = require('autocannon');

const url = 'http://localhost:3000';
const duration = 30;

const instance = autocannon({
    url,
    duration
}, (err,result)=>{
    if(err)
    {
        console.log('Error:', err);
    }else
    {
        console.log(`URL:${url}`)
        console.log('Request:',result.requests.total);
        console.log('duration:',result.duration);

    }
});

autocannon.track(instance);