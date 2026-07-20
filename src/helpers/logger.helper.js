import pino from 'pino';

const logger = pino({
    transport: {
        target: 'pino-pretty',
        options: {
        colorize: true,
        translateTime: 'SYS:standard', // Formats the timestamp nicely
        ignore: 'pid,hostname', // Keeps the console uncluttered
        },
    },
    });

export default logger;