import Redis from 'ioredis';
import {env} from '@/config/env';

let redis : Redis;

const redisConnect = async()=>{
    try {
        redis = new Redis(env.REDIS_URL,{

        });

        redis.on('connect',()=>{
            console.log('Redis Connected');
        });

        redis.on('error',(err)=>{
            console.log('Redis Error', err);
        });

        await redis.ping();
    } catch (error) {
        console.log('Redis Connection Failed ', error);
        process.exit(1);
    }
}

export default redisConnect;