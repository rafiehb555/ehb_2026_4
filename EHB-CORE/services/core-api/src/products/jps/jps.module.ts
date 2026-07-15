import { Module } from '@nestjs/common';
import { UideModule } from '../../uide/uide.module';
import { PlatformModule } from '../../platform/platform.module';
import { UgeModule } from '../../uge/uge.module';
import { UweModule } from '../../uwe/uwe.module';
import { UseModule } from '../../use/use.module';
import { UcreModule } from '../../ucre/ucre.module';
import { UppeModule } from '../../uppe/uppe.module';
import { UpreModule } from '../../upre/upre.module';
import { UkeModule } from '../../uke/uke.module';
import { JpsService } from './jps.service';
import { JpsController } from './jps.controller';

/**
 * JPS product (P1) — composes the engines into the professional lifecycle.
 * A product imports engine modules; it adds NO core capability of its own (Vol 1 §7).
 */
@Module({
  imports: [UideModule, PlatformModule, UgeModule, UweModule, UseModule, UcreModule, UppeModule, UpreModule, UkeModule],
  controllers: [JpsController],
  providers: [JpsService],
  exports: [JpsService],
})
export class JpsModule {}
