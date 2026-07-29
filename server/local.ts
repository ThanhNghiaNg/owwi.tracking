import 'dotenv/config';
import {start} from './index.js';
start().catch(error=>{console.error(error);process.exit(1)});
