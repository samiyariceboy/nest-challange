import { Controller, Get, Redirect, Res } from '@nestjs/common';
import { AppService } from '../services/ApplicationServices/app.service';
import { ApiTags } from '@nestjs/swagger';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiTags('Default')
  @Redirect('/swagger', 302)
  redirectToSwagger(@Res() res: Response) {
    const swaggerUrl = `http://localhost:${3000}/swagger`;
    return Redirect(swaggerUrl);
  }
}
