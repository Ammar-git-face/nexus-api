import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    // Bug fix: the root endpoint returned a personalized placeholder; fixed to return the documented "Hello World!" response.
    return 'Hello World!';
  }
}
