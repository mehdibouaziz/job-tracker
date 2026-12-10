import {join} from "path";

import {Module} from '@nestjs/common';
import {ConfigModule, ConfigService} from '@nestjs/config';
import {ServeStaticModule} from "@nestjs/serve-static";
import {MongooseModule} from '@nestjs/mongoose';

import {AppController} from './app.controller.js';
import {AppService} from './app.service.js';
import {JobsModule} from './jobs/jobs.module.js';

@Module({
    imports: [
        ConfigModule.forRoot(),
        MongooseModule.forRoot(process.env.MONGODB_URI ?? ''),
        MongooseModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (config: ConfigService)=> ({uri: config.getOrThrow<string>('MONGODB_URI')}),
        }),
        ServeStaticModule.forRoot({
            rootPath: join(import.meta.dirname, '..', 'client'),
            exclude: ['/api/{*path}'],
        }),
        JobsModule
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {
}
