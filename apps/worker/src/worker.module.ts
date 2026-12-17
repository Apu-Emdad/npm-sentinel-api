import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { AnalyzerModule } from '@app/analyzer/analyzer/analyzer.module.js';
import { QUEUE } from '@app/common/constants/queues.js';
import { RegistryModule } from '@app/analyzer/registry/registry.module.js';
import { ScanProcessor } from './scan.processor.js';

/**
 * WORKER: scan job consumer
 *
 * Registers the scans queue on the consumer side and provides ScanProcessor,
 * which BullMQ turns into a Worker that pulls jobs from Redis. Loaded only by
 * the worker process (WorkerAppModule), never by the API.
 */
@Module({
  imports: [
    BullModule.registerQueue({ name: QUEUE.SCANS }),
    RegistryModule,
    AnalyzerModule,
  ],
  providers: [ScanProcessor],
})
export class WorkerModule {}
